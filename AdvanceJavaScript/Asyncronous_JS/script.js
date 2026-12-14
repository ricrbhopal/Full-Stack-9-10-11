//Asyncronous Java script

// function abc(x) {
//   console.log(x);
// }

// abc(1);
// abc(2);
// abc(3);
// abc(4);
// abc(5);
// setTimeout(()=>{
//     abc(12)
// },1)
// abc(6);
// abc(7);
// abc(8);
// abc(9);
// abc(10);

//CallBack Hell

// function getData(D, nextData) {

//   setTimeout(() => {
//     console.log(D);
//     if (nextData) {
//       nextData();
//     }
//   }, 2000);
// }

// getData(1, () => {
//   getData(2, () => {
//     getData(3, () => {
//       getData(4, () => {
//         getData(5);
//       });
//     });
//   });
// });

//Promises

function fetchData(D) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (D === 5) {
        reject("Data not Found");
      } else {
        console.log(D);
        resolve("Data Found");
      }
    }, 2000);
  });
}

fetchData(1)
  .then(() => fetchData(2))
  .then(() => fetchData(3))
  .then(() => fetchData(4))
  .then(() => fetchData(5))
  .then(() => fetchData(6))
  .catch(() => {
    console.log("five Not Found");
  });
