message.classList.add("show");
body {
  background: url('himalayas.jpg') no-repeat center center fixed;
  background-size: cover;
  filter: brightness(0.8);
}
hands.onResults(results => {
  if (results.multiHandLandmarks.length === 2) {
    const palm1 = getPalmCenter(results.multiHandLandmarks[0]);
    const palm2 = getPalmCenter(results.multiHandLandmarks[1]);
    const dist = distance(palm1, palm2);

    if (dist < 0.1) { // threshold (tweak as needed)
      loading.style.display = "block";
      setTimeout(() => {
        loading.style.display = "none";
        message.classList.add("show"); // fade-in
      }, 2000);
    }
  }
});
if (dist < 0.1) { // palms close together
  loading.style.display = "block";
  setTimeout(() => {
    loading.style.display = "none";
    message.classList.add("show"); // fade-in effect
  }, 2000);
}
