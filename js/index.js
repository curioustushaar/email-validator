console.log("This is my Script");

let result = {
    tag: "",
    free: true,
    role: false,
    user: "tushar123",
    email: "tushar123@gmil.com",
    score: 0.16,
    state: "deliverable",
    domain: "gmil.com",
    reason: "valid_mailbox",
    mx_found: true,
    catch_all: null,
    disposable: false,
    smtp_check: true,
    did_you_mean: "tushar123@gmail.com",
    format_valid: true,
  };

submitBtn.addEventListener("click", async(e) => {
    e.preventDefault()
  console.log("Clicked");

  let key = "ema_live_UaRVD68jDGNUXJ66CIWH30EAM1VM1Fr41hg1DXyc";
  let email = document.getElementById("username").value;
  let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;
  let res = await fetch(url)
  let result = await res.json()

  let str = ``;
for (key of Object.keys(result)) {
  str = str + `<div>${key}: ${result[key]}</div>`;
}
console.log(str);
resultCont.innerHTML = str;
});



