const username = document.getElementById('username');
const startbt = document.getElementById('startbt');
const display = document.getElementById('display');
startbt.addEventListener('click', nation);

const countryNames = {
  IN: "India",
  US: "United States",
  NP: "Nepal",
  PK: "Pakistan",
  BD: "Bangladesh",
  CA: "Canada",
  AU: "Australia",
  GB: "United Kingdom",
  MU: "Mauritius"
};

async function nation() {
  const name = username.value.trim();

  if (!name) {
    display.innerHTML = `<p style="font-family: cursive; color:red; font-size:30px;">Aree Baba.. Naam toh Daloo </p>`;
    return;
  }


  display.innerHTML = `<p style="font-family: cursive; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:35px;">Guessing...</p>`;

  try {
    const result = await fetch(`https://api.nationalize.io?name=${name}`);

  
    if (result.status === 429) {
      throw new Error("Request limit reached (429)");
    }

    const data = await result.json();
    console.log(data);

    if (data.country.length > 0) {
      const top = data.country[0];
      const country = countryNames[top.country_id] || top.country_id;
      const flagUrl = `https://flagcdn.com/48x36/${top.country_id.toLowerCase()}.png`;

      display.innerHTML = `
        <p style="font-family: cursive; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:30px">Your Name: ${name}</p>
        <p style="font-family: cursive; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:30px">
          Country: 
          <img src="${flagUrl}" alt="${country}" style="width:30px; height:auto; vertical-align:middle;"> 
          ${top.country_id}
        </p>
        <p style="font-family: cursive; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:30px">Country Name: ${country}</p>
        <p style="font-family: cursive; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:30px">Probability: ${(top.probability * 100).toFixed(2)}%</p>
      `;
    } else {
      display.innerHTML = `<p style="font-family: cursive; color:red; text-shadow: 5px 5px 8px rgba(0, 0, 0, 0.3); font-size:30px">No Country Found!</p>`;
    }
  } catch (error) {
    console.error(error);
    const errormsg = error.message || String(error);

    if (errormsg.toLowerCase().includes("limit") || errormsg.includes("429")) {
      display.innerHTML = `<p style="font-family: cursive; color:red; font-size:30px;">API ka Limit Hi khatam hogaya! Try After Few Hours..</p>`;
    } else {
      display.innerHTML = `<p style="font-family: cursive; color:red; font-size:30px;">Something Went Wrong! Try Again...</p>`;
    }
  }
}
