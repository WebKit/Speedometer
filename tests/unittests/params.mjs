import { Params, defaultParams } from "../../resources/shared/params.mjs";

describe("Params", () => {
    describe("toSearchParams", () => {
        it("should be empty for defaultParams", () => {
            expect(defaultParams.toSearchParams()).to.equal("");
        });
        it("should be empty for empty Params", () => {
            const params = new Params();
            expect(params.tags).to.eql(["default"]);
            expect(params.toSearchParams()).to.equal("");
        });
        it("should contain custom viewport", () => {
            const params = new Params(
                new URLSearchParams({
                    viewport: "100x200",
                })
            );
            expect(params.toSearchParams()).to.equal("viewport=100x200");
        });
        it("should not contain default viewport", () => {
            const params = new Params(
                new URLSearchParams({
                    viewport: "800x600",
                })
            );
            expect(params.toSearchParams()).to.equal("");
        });
        it("should contain custom iterationCount", () => {
            const params = new Params(
                new URLSearchParams({
                    iterationCount: "100",
                })
            );
            expect(params.toSearchParams()).to.equal("iterationCount=100");
        });
        it("should contain single suite", () => {
            const params = new Params(
                new URLSearchParams({
                    suites: "Suite1",
                })
            );
            expect(params.toSearchParams()).to.equal("suites=Suite1");
        });
        it("should ignore a single default tag", () => {
            const params = new Params(
                new URLSearchParams({
                    tags: ["default"],
                })
            );
            expect(params.toSearchParams()).to.equal("");
        });
        it("should contain multiple single suite", () => {
            const params = new Params(
                new URLSearchParams({
                    suites: "SuiteB,Suite1,SuiteA",
                })
            );
            expect(params.toSearchParams()).to.equal("suites=SuiteB%2CSuite1%2CSuiteA");
        });
        it("should contain multiple tags", () => {
            const params = new Params(
                new URLSearchParams({
                    tags: "tagB,tag1,tagA",
                })
            );
            expect(params.toSearchParams()).to.equal("tags=tagB%2Ctag1%2CtagA");
        });
        it("should support no suites", () => {
            const params = new Params(
                new URLSearchParams({
                    suites: "",
                })
            );
            expect(params.toSearchParams()).to.equal("suites=");
        });
        it("should contain custom measurementMethod", () => {
            const params = new Params(
                new URLSearchParams({
                    measurementMethod: "continuous",
                })
            );
            expect(params.toSearchParams()).to.equal("measurementMethod=continuous");
        });
        it("should not contain default measurementMethod", () => {
            const params = new Params(
                new URLSearchParams({
                    measurementMethod: "raf",
                })
            );
            expect(params.toSearchParams()).to.equal("");
        });
    });
    describe("isDefault", () => {
        it("should return true for defaultParams", () => {
            expect(defaultParams.isDefault()).to.be(true);
        });
        it("should return false for newly instantiated empty Params", () => {
            const params = new Params();
            expect(params.isDefault()).to.be(false);
        });
        it("should return false for custom params", () => {
            const params = new Params(
                new URLSearchParams({
                    iterationCount: "100",
                })
            );
            expect(params.isDefault()).to.be(false);
        });
    });

    describe("parse input params", () => {
        it("should parse custom viewport", () => {
            const params = new Params(
                new URLSearchParams({
                    viewport: "100x300",
                })
            );
            expect(params.viewport).to.eql({ width: 100, height: 300 });
        });
        it("should parse custom iterationCount", () => {
            const params = new Params(
                new URLSearchParams({
                    iterationCount: "100",
                })
            );
            expect(params.iterationCount).to.equal(100);
        });
        it("should parse custom tags", () => {
            const params = new Params(
                new URLSearchParams({
                    tags: "tagB,tag1,tagA",
                })
            );
            expect(params.tags).to.eql(["tagB", "tag1", "tagA"]);
        });
        it("should parse custom suites", () => {
            const params = new Params(
                new URLSearchParams({
                    suites: "SuiteB,Suite1,SuiteA",
                })
            );
            expect(params.suites).to.eql(["SuiteB", "Suite1", "SuiteA"]);
        });
        it("should parse measurementMethod=continuous", () => {
            const params = new Params(
                new URLSearchParams({
                    measurementMethod: "continuous",
                })
            );
            expect(params.measurementMethod).to.equal("continuous");
        });
        it("should reject invalid measurementMethod", () => {
            expect(() => {
                new Params(
                    new URLSearchParams({
                        measurementMethod: "invalid",
                    })
                );
            }).to.throwError();
        });
        it("should warn on unused params when warnUnused is true", () => {
            const consoleErrorStub = sinon.stub(console, "error");
            try {
                new Params(new URLSearchParams({ unknownParam: "value" }), true);
                expect(consoleErrorStub.calledOnce).to.be(true);
                expect(consoleErrorStub.calledWith("Got unused search params: unknownParam")).to.be(true);
            } finally {
                consoleErrorStub.restore();
            }
        });
        it("should not warn on unused params when warnUnused is false", () => {
            const consoleErrorStub = sinon.stub(console, "error");
            try {
                new Params(new URLSearchParams({ unknownParam: "value" }), false);
                expect(consoleErrorStub.called).to.be(false);
            } finally {
                consoleErrorStub.restore();
            }
        });
    });
});
