function BrowserHistory() {
  this.stack = [];
}

BrowserHistory.prototype.visit = function (page) {
  this.stack.push(page);
};

BrowserHistory.prototype.back = function () {
  return this.stack.pop();
};

const history1 = new BrowserHistory();
history1.visit("google.com");
history1.visit("github.com");
console.log(history1.back()); // github.com