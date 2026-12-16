class StepScheduler {
    constructor(syncCallback, asyncCallback, params) {
        this._syncCallback = syncCallback;
        this._asyncCallback = asyncCallback;
        this._params = params;
    }

    start() {
        return new Promise((resolve, reject) => {
            let settled = false;
            const safeResolve = (value) => {
                if (settled)
                    return;
                settled = true;
                resolve(value);
            };
            const safeReject = (error) => {
                if (settled)
                    return;
                settled = true;
                reject(error);
            };
            const schedule = () => {
                try {
                    this._scheduleCallbacks(safeResolve, safeReject, () => settled);
                } catch (error) {
                    safeReject(error);
                }
            };
            if (this._params.waitBeforeSync)
                setTimeout(schedule, this._params.waitBeforeSync);
            else
                schedule();
        });
    }
}

class RAFStepScheduler extends StepScheduler {
    _scheduleCallbacks(resolve, reject, isSettled = () => false) {
        let failed = false;
        let syncPromise;
        const aborted = () => failed || isSettled();
        const fail = (error) => {
            if (aborted())
                return;
            failed = true;
            reject(error);
        };
        requestAnimationFrame(() => {
            if (aborted())
                return;
            try {
                const result = this._syncCallback();
                if (result && typeof result.then === "function") {
                    syncPromise = Promise.resolve(result);
                    syncPromise.catch(fail);
                }
            } catch (error) {
                fail(error);
            }
        });
        requestAnimationFrame(() => {
            if (aborted())
                return;
            setTimeout(() => {
                const runAsync = () => {
                    if (aborted())
                        return;
                    try {
                        this._asyncCallback();
                        setTimeout(resolve, 0);
                    } catch (error) {
                        fail(error);
                    }
                };
                if (syncPromise)
                    syncPromise.then(runAsync, fail);
                else
                    runAsync();
            }, 0);
        });
    }
}

class AsyncRAFStepScheduler extends StepScheduler {
    static mc = new MessageChannel();
    _scheduleCallbacks(resolve, reject, isSettled = () => false) {
        let gotTimer = false;
        let gotMessage = false;
        let gotPromise = false;
        let failed = false;
        const aborted = () => failed || isSettled();

        const fail = (error) => {
            if (aborted())
                return;
            failed = true;
            reject(error);
        };

        const tryTriggerAsyncCallback = () => {
            if (aborted() || !gotTimer || !gotMessage || !gotPromise)
                return;

            try {
                this._asyncCallback();
                setTimeout(resolve, 0);
            } catch (error) {
                fail(error);
            }
        };

        requestAnimationFrame(async () => {
            if (aborted())
                return;
            try {
                await this._syncCallback();
            } catch (error) {
                fail(error);
                return;
            }
            gotPromise = true;
            tryTriggerAsyncCallback();
        });

        requestAnimationFrame(() => {
            if (aborted())
                return;
            setTimeout(async () => {
                await Promise.resolve();
                gotTimer = true;
                tryTriggerAsyncCallback();
            });

            AsyncRAFStepScheduler.mc.port1.addEventListener(
                "message",
                async function () {
                    await Promise.resolve();
                    gotMessage = true;
                    tryTriggerAsyncCallback();
                },
                { once: true }
            );
            AsyncRAFStepScheduler.mc.port1.start();
            AsyncRAFStepScheduler.mc.port2.postMessage("speedometer");
        });
    }
}

export const STEP_SCHEDULER_LOOKUP = {
    __proto__: null,
    raf: RAFStepScheduler,
    async: AsyncRAFStepScheduler,
};
