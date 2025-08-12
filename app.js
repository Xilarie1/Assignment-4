const pyramidContainer = document.body;

function makePyramids() {
  // remove old pyramids
  document.querySelectorAll(".pyramids").forEach((pyramid) => pyramid.remove());

  // random number of pyramids +1 between 1 and number multiplied
  const pyramidCount = Math.floor(Math.random() * 17500) + 1;

  for (let i = 0; i < pyramidCount; i++) {
    const pyramid = document.createElement("div");
    pyramid.classList.add("pyramids");

    // random color
    pyramid.style.borderBottomColor = `#${Math.floor(
      Math.random() * 16777215
    ).toString(16)}`;

    // random position
    pyramid.style.left = `${Math.random() * window.innerWidth}px`;
    pyramid.style.top = `${Math.random() * window.innerHeight}px`;

    // random animation speed
    pyramid.style.animationDuration = `${Math.random() * 5 + 1}s`;

    pyramidContainer.appendChild(pyramid);
  }
}
