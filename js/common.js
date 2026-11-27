async function loadParts() {
  const header = await fetch("/common/header.html");
  const footer = await fetch("/common/footer.html");

  document.getElementById("header").innerHTML =
    await header.text();

  document.getElementById("footer").innerHTML =
    await footer.text();
}

loadParts();