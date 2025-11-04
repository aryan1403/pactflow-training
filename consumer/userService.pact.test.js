const { Pact } = require("@pact-foundation/pact");
const {expect} = require("chai");
const path = require("path");

const provider = new Pact({
  consumer: "UserServiceConsumer",
  provider: "UserServiceProvider",
  port: 3000,
  log: path.resolve(process.cwd(), "logs", "pact.log"),
  dir: path.resolve(process.cwd(), "pacts"),
  logLevel: "INFO",
});

describe("User Service Pact", () => {
  before(async () => await provider.setup());
  after(async () => {
    
  });

  describe("when a request to get user details is made", () => {
    before(() =>
      provider.addInteraction({
        state: "User with ID 123 exists",
        uponReceiving: "a request for user details with ID 123",
        withRequest: {
          method: "GET",
          path: "/users/123",
        },
        willRespondWith: {
          status: 200,
          headers: { "Content-Type": "application/json" },
          body: {
            id: 123,
            name: "John Doe",
          },
        },
      })
    );
  });

  it("should receive the user details", async () => {
    const response = await fetch("http://localhost:3000/users/123");
    const data = await response.json();

    expect(data).to.deep.equal({ id: 123, name: "John Doe" });
  });
});
