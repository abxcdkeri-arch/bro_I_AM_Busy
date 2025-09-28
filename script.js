const itemGrid = document.getElementById('item-grid');
const blob = document.getElementById("blob");

document.body.onpointermove = event => { 
  const { clientX, clientY } = event;
  
  blob.animate({
    left: `${clientX}px`,
    top: `${clientY}px`
  }, { duration: 3000, fill: "forwards" });
}

const totalItems = 45;

for (let i = 0; i < totalItems; i++) {
    const card = document.createElement('div');
    card.classList.add('item-card');
    card.style.setProperty('--i', i);

    const title = document.createElement('h3');
    title.textContent = `Animated Item ${i + 1}`;

    const description = document.createElement('p');
    description.textContent = 'This is a cool, animated item. Hover over me to see the effect!';

    card.appendChild(title);
    card.appendChild(description);
    itemGrid.appendChild(card);
}
