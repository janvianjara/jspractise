const counter = {
  count: 0,
  increment() {
    setTimeout(() => {
      this.count++;
      console.log(this.count);
    }, 1000);
  }
};

const counter1 = {
  count: 0,
  increment() {
    setTimeout(function () {
      this.count++;
      console.log(this.count);
    }.bind(this), 1000);
  }
};
counter.increment();
counter1.increment()
console.log(counter1);
console.log(counter);



