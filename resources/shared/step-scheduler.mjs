class StepScheduler {
    constructor(syncCallback, asyncCallback, params) {
        this._syncCallback = syncCallback;
        this._asyncCallback = asyncCallback;
        this._params = params;
    }

    start() {
        return new Promise((resolve) => {
            if (this._params.waitBeforeSync)
                setTimeout(() => this._scheduleCallbacks(resolve), this._params.waitBeforeSync);
            else
                this._scheduleCallbacks(resolve);
        });
    }
}

class RAFStepScheduler extends StepScheduler {
    _scheduleCallbacks(resolve) {
        requestAnimationFrame(() => this._syncCallback());
        requestAnimationFrame(() => {
            setTimeout(() => {
                this._asyncCallback();
                setTimeout(resolve, 0);
            }, 0);
        });
    }
}

class AsyncRAFStepScheduler extends StepScheduler {
    static mc = new MessageChannel();
    _scheduleCallbacks(resolve) {
        let gotTimer = false;
        let gotMessage = false;
        let gotPromise = false;

        const tryTriggerAsyncCallback = () => {
            if (!gotTimer || !gotMessage || !gotPromise)
                return;

            this._asyncCallback();
            setTimeout(resolve, 0);
        };

        requestAnimationFrame(async () => {
            await this._syncCallback();
            gotPromise = true;
            tryTriggerAsyncCallback();
        });

        requestAnimationFrame(() => {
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

export class ContinuousStepScheduler extends StepScheduler {
    constructor(steps, syncCallback, asyncCallback, params) {
        super(syncCallback, asyncCallback, params);
        this._steps = steps;
    }

    _scheduleCallbacks(resolve) {
        const steps = this._steps;
        if (!steps.length) {
            resolve([]);
            return;
        }
        const lastIndex = steps.length - 1;
        const results = new Array(steps.length);
        const mc = lastIndex > 0 ? new MessageChannel() : null;
        let idx = 0;
        let stepStartTime = 0;
        let syncEndTime = 0;

        const finishFinalAsync = () => {
            const asyncEndTime = this._asyncCallback(steps[lastIndex], true);
            results[lastIndex] = { step: steps[lastIndex], syncTime: syncEndTime - stepStartTime, asyncTime: asyncEndTime - syncEndTime };
            setTimeout(() => {
                mc?.port1.close();
                mc?.port2.close();
                resolve(results);
            }, 0);
        };

        const runCurrentStep = (startTime) => {
            const isFinal = idx === lastIndex;
            const times = this._syncCallback(steps[idx], startTime, !isFinal);
            stepStartTime = times.startTime;
            syncEndTime = times.syncEndTime;
            if (!isFinal)
                mc.port2.postMessage(null);
            else if (lastIndex > 0)
                requestAnimationFrame(() => setTimeout(finishFinalAsync, 0));
        };

        if (mc) {
            mc.port1.onmessage = () => {
                const boundaryTime = this._asyncCallback(steps[idx], false);
                results[idx] = { step: steps[idx], syncTime: syncEndTime - stepStartTime, asyncTime: boundaryTime - syncEndTime };
                idx++;
                runCurrentStep(boundaryTime);
            };
        }

        requestAnimationFrame(() => runCurrentStep(null));
        if (lastIndex === 0)
            requestAnimationFrame(() => setTimeout(finishFinalAsync, 0));
    }
}

export const STEP_SCHEDULER_LOOKUP = {
    __proto__: null,
    raf: RAFStepScheduler,
    async: AsyncRAFStepScheduler,
};
