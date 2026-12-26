// export function createEvidencePanel(root, gameState) {
//   const element = document.createElement("section");
//   element.className = "evidence-overlay hidden";
//   element.innerHTML = `
//     <div class="overlay-panel evidence-panel">
//       <div class="overlay-header">
//         <h2>Evidence</h2>
//         <button type="button" data-evidence-close>Close</button>
//       </div>
//       <div class="evidence-list" data-evidence-list></div>
//     </div>
//   `;
//   root.appendChild(element);

//   const list = element.querySelector("[data-evidence-list]");

//   function render() {
//     if (gameState.collectedEvidence.length === 0) {
//       list.innerHTML = `<p>No evidence collected yet</p>`;
//       return;
//     }

//     list.innerHTML = gameState.collectedEvidence
//       .map(
//         (item) => `
//           <div class="evidence-item">
//             <strong>${item.title ?? item}</strong>
//             ${item.description ? `<p>${item.description}</p>` : ""}
//           </div>
//         `
//       )
//       .join("");
//   }

//   function open() {
//     render();
//     element.classList.remove("hidden");
//   }

//   function close() {
//     element.classList.add("hidden");
//   }

//   function toggle() {
//     if (element.classList.contains("hidden")) {
//       open();
//       return;
//     }

//     close();
//   }

//   element.querySelector("[data-evidence-close]").addEventListener("click", close);

//   return { close, open, render, toggle };
// }
