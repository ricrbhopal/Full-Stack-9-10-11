async function fetchData(D) {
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

try {
  await fetchData(1);
  await fetchData(2);
  await fetchData(3);
  await fetchData(4);
  await fetchData(5);
  await fetchData(6);
} catch (error) {
  console.log("data not found");
} finally {
  console.log("task complete");
}
