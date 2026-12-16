async function getNewJoke() {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart",
    );
    const data = await response.json();

    console.log(response.status, response.statusText);

    console.log(response.ok);

    document.getElementById("setup").innerText = data.setup;
    document.getElementById("delivery").innerText = data.delivery;
  } catch (e) {
    console.log(e.message);
  } finally {
    console.log("API calling Done");
  }
}
