const submitBtn = document.getElementById("submitBtn");
const resultCont = document.getElementById("resultCont");

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault(); // stop form reload

  console.log("Clicked!");
  resultCont.innerHTML = `<img width="123" src="img/loading.svg" alt="Loading...">`;

  let apiKey = "ema_live_BgXxdblfeaNDHVVHOYAFQqeir1mCeSOjG5Fs0TZj"; // 🔑 replace with real API key
  let email = document.getElementById("username").value;
  let url = `https://api.emailvalidation.io/v1/info?apikey=${apiKey}&email=${email}`;

  try {
    let res = await fetch(url);
    let result = await res.json();

    let str = "";
    for (let k of Object.keys(result)) {
      if (result[k] && result[k].toString().trim() !== "") {
        str += `<div>${k}: ${result[k]}</div>`;
      }
    }

    console.log(str);
    resultCont.innerHTML = str || "No results found";
  } catch (error) {
    console.error(error);
    resultCont.innerHTML = `<div style="color:red">Error fetching results</div>`;
  }
});
