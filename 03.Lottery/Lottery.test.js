const { expect } = require("chai");
const lottery = require("./Lottery");

describe("Tests Lottery", function () {
    describe("buyLotteryTicket", function () {
        it("should throw an error if buy is false", function () {
            expect(() => lottery.buyLotteryTicket(10, 1, false)).to.throw("Unable to buy lottery ticket!");
            expect(() => lottery.buyLotteryTicket(20, 5, false)).to.throw("Unable to buy lottery ticket!");
        });

        it("should throw an error for invalid ticketPrice (<= 0 or not a number)", function () {
            expect(() => lottery.buyLotteryTicket(0, 1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(-5, 1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket("10", 1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(null, 1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(undefined, 1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket([], 1, true)).to.throw("Invalid input!");
        });

        it("should throw an error for invalid ticketCount (< 1 or not a number)", function () {
            expect(() => lottery.buyLotteryTicket(10, 0, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, -1, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, "1", true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, null, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, undefined, true)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, [], true)).to.throw("Invalid input!");
        });

        it("should throw an error for invalid buy parameter (not boolean)", function () {
            expect(() => lottery.buyLotteryTicket(10, 1, "true")).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, 1, 1)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, 1, null)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, 1, undefined)).to.throw("Invalid input!");
            expect(() => lottery.buyLotteryTicket(10, 1, {})).to.throw("Invalid input!");
        });

        it("should return correct message with valid inputs", function () {
            expect(lottery.buyLotteryTicket(10, 1, true)).to.equal("You bought 1 tickets for 10$.");
            expect(lottery.buyLotteryTicket(5, 4, true)).to.equal("You bought 4 tickets for 20$.");
            expect(lottery.buyLotteryTicket(2.5, 2, true)).to.equal("You bought 2 tickets for 5$.");
        });
    });

    describe("checkTicket", function () {
        it("should throw an error if ticketNumbers or luckyNumbers is not an array", function () {
            expect(() => lottery.checkTicket("123456", [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], "123456")).to.throw("Invalid input!");
            expect(() => lottery.checkTicket(123456, [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], 123456)).to.throw("Invalid input!");
            expect(() => lottery.checkTicket({}, [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], {})).to.throw("Invalid input!");
            expect(() => lottery.checkTicket(null, [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], null)).to.throw("Invalid input!");
            expect(() => lottery.checkTicket(undefined, [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
        });

        it("should throw an error if length of ticketNumbers or luckyNumbers is not exactly 6", function () {
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6, 7], [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([], [1, 2, 3, 4, 5, 6])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7])).to.throw("Invalid input!");
            expect(() => lottery.checkTicket([1, 2, 3, 4, 5, 6], [])).to.throw("Invalid input!");
        });

        it("should return 'Congratulations you win, check your reward!' when 3, 4 or 5 numbers match", function () {
            expect(lottery.checkTicket([1, 2, 3, 7, 8, 9], [1, 2, 3, 10, 11, 12])).to.equal("Congratulations you win, check your reward!");
            expect(lottery.checkTicket([1, 2, 3, 4, 8, 9], [1, 2, 3, 4, 11, 12])).to.equal("Congratulations you win, check your reward!");
            expect(lottery.checkTicket([1, 2, 3, 4, 5, 9], [1, 2, 3, 4, 5, 12])).to.equal("Congratulations you win, check your reward!");
        });

        it("should return 'You win the JACKPOT!!!' when all 6 numbers match", function () {
            expect(lottery.checkTicket([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6])).to.equal("You win the JACKPOT!!!");
            expect(lottery.checkTicket([6, 5, 4, 3, 2, 1], [1, 2, 3, 4, 5, 6])).to.equal("You win the JACKPOT!!!");
        });

        it("should return undefined if less than 3 numbers match", function () {
            expect(lottery.checkTicket([1, 2, 7, 8, 9, 10], [1, 2, 11, 12, 13, 14])).to.be.undefined;
            expect(lottery.checkTicket([1, 7, 8, 9, 10, 11], [1, 12, 13, 14, 15, 16])).to.be.undefined;
            expect(lottery.checkTicket([1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12])).to.be.undefined;
        });
    });

    describe("secondChance", function () {
        it("should throw an error for invalid ticketID (not a number)", function () {
            expect(() => lottery.secondChance("123", [123, 456])).to.throw("Invalid input!");
            expect(() => lottery.secondChance(null, [123, 456])).to.throw("Invalid input!");
            expect(() => lottery.secondChance(undefined, [123, 456])).to.throw("Invalid input!");
            expect(() => lottery.secondChance({}, [123, 456])).to.throw("Invalid input!");
            expect(() => lottery.secondChance([], [123, 456])).to.throw("Invalid input!");
            expect(() => lottery.secondChance(true, [123, 456])).to.throw("Invalid input!");
        });

        it("should throw an error for invalid secondChanceWinningIDs (not an array)", function () {
            expect(() => lottery.secondChance(123, "123")).to.throw("Invalid input!");
            expect(() => lottery.secondChance(123, 123)).to.throw("Invalid input!");
            expect(() => lottery.secondChance(123, null)).to.throw("Invalid input!");
            expect(() => lottery.secondChance(123, undefined)).to.throw("Invalid input!");
            expect(() => lottery.secondChance(123, {})).to.throw("Invalid input!");
            expect(() => lottery.secondChance(123, true)).to.throw("Invalid input!");
        });

        it("should return 'You win our second chance prize!' if ticketID is included in secondChanceWinningIDs", function () {
            expect(lottery.secondChance(100, [50, 100, 150])).to.equal("You win our second chance prize!");
            expect(lottery.secondChance(1, [1])).to.equal("You win our second chance prize!");
            expect(lottery.secondChance(0, [0, 5, 10])).to.equal("You win our second chance prize!");
        });

        it("should return 'Sorry, your ticket didn't win!' if ticketID is not included in secondChanceWinningIDs", function () {
            expect(lottery.secondChance(999, [50, 100, 150])).to.equal("Sorry, your ticket didn't win!");
            expect(lottery.secondChance(100, [])).to.equal("Sorry, your ticket didn't win!");
            expect(lottery.secondChance(5, [1, 2, 3, 4])).to.equal("Sorry, your ticket didn't win!");
        });
    });
});