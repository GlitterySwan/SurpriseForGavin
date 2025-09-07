
let currentTimeouts = []; // Array to store all setTimeout IDs
let animationStopped = false; // Flag to check if animation should be skipped

function typeMessage(containerId, speed = 200) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const elements = container.querySelectorAll("p, h2"); // include h2 and p
  let delay = 0;

  elements.forEach(el => {
    const nodes = Array.from(el.childNodes); // keeps text + tags
    el.innerHTML = "";

    nodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        // split normal text into words
        const words = node.textContent.split(/(\s+)/);
        words.forEach(word => {
          if (word.match(/\s+/)) {
            el.appendChild(document.createTextNode(word));
          } else if (word.length > 0) {
            const span = document.createElement("span");
            span.textContent = word;
            span.classList.add("word");
            el.appendChild(span);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "A") {
        // special case: animate inside links too
        const link = document.createElement("a");
        link.href = node.href;
        link.target = node.target;
        link.style.color = node.style.color; // preserve inline style if any

        const words = node.textContent.split(/(\s+)/);
        words.forEach(word => {
          if (word.match(/\s+/)) {
            link.appendChild(document.createTextNode(word));
          } else if (word.length > 0) {
            const span = document.createElement("span");
            span.textContent = word;
            span.classList.add("word");
            link.appendChild(span);
          }
        });

        el.appendChild(link);
      } else {
        // fallback: keep other elements
        el.appendChild(node);
      }
    });

    // animate spans
    const spans = el.querySelectorAll(".word");
    spans.forEach((span, i) => {
      setTimeout(() => {
        span.classList.add("visible");
      }, delay + i * speed);
    });

    // short fixed delay between elements
    delay += spans.length * speed + 600;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  typeMessage("messageContent", 150);
});


function skipAnimation() {
  animationStopped = true; // Set flag to true
  // Clear all pending timeouts
  currentTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  currentTimeouts = []; // Clear the array

  // Immediately show all words
  const allWords = document.querySelectorAll(".word");
  allWords.forEach(span => {
    span.classList.add("visible");
  });

  // Hide the skip button
  const skipButton = document.getElementById("skipBtn");
  if (skipButton) {
    skipButton.style.display = "none";
  }
}


document.addEventListener("DOMContentLoaded", () => {
  typeMessage("messageContent", 150);

  const skipButton = document.getElementById("skipBtn");
  if (skipButton) {
    skipButton.addEventListener("click", skipAnimation);
  }
});