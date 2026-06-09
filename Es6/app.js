function myFunc() {
  return new Promise((res, rej) => {
    // res("Hello");
    setTimeout(() => {
      console.log("Hello");
      res("Promise resolved");
    }, 2000);
  });
}

async function init() {
  let result = await myFunc();

  console.log(result);
}

init();
