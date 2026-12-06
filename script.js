const campaign = [
  ["14","STORY + REEL","A close-up teaser: a new Yuja neighborhood is on the way.","Spark curiosity."],
  ["13","STORIES","A simple countdown sticker with a cropped detail from the new space.","Invite people to follow along."],
  ["12","STATIC POST","“Something fresh is coming to Dogpatch.” Keep the location reveal for the next beat.","Build anticipation."],
  ["11","REEL","A quick behind the scenes look at packing, prep, or getting the new space ready.","Make the launch feel personal."],
  ["10","STORIES","Ask Dogpatch: what are your neighborhood favorites?","Start a local conversation."],
  ["09","CAROUSEL","Meet Yuja: good bowls, fresh ingredients, housemade sauces, and froyo.","Introduce the brand."],
  ["08","REEL","A satisfying menu close-up: color, texture, sauce, toppings, and the first bite.","Create appetite appeal."],
  ["07","CAROUSEL","A mini neighborhood guide featuring nearby businesses and places to explore.","Show local connection."],
  ["06","STORIES","Poll: what should we feature first — bowls, froyo, or a little of both?","Encourage interaction."],
  ["05","REEL","Meet the people behind Yuja and share what they’re excited to bring to Dogpatch.","Build familiarity."],
  ["04","STATIC POST","Opening details: date, address, hours, and what to expect.","Make the information clear."],
  ["03","STORIES + REEL","A final behind the scenes check-in and a look around the new location.","Build excitement."],
  ["02","CAROUSEL","A short guide to visiting: where to find us, what to try, and who to bring.","Help plan a visit."],
  ["01","REEL + STORIES","Tomorrow, we open! A warm invitation to come say hello.","Drive opening-day visits."]
];
const timeline = document.querySelector("#timeline");
campaign.forEach((item, i) => {
  const row = document.createElement("div");
  row.className = "timeline-row";
  item.forEach(value => {
    const cell = document.createElement("span");
    cell.textContent = value;
    row.appendChild(cell);
  });
  timeline.appendChild(row);
});
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
