document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('orderBtn');
  const msg = document.getElementById('message');

  btn.addEventListener('click', () => {
    // flavor list
    const list = ['Milk Tea', 'Green Tea', 'Taro', 'Thai', 'Coffee', 'Honeydew'];


      const choice = list[Math.floor(Math.random() * list.length)];
      msg.textContent = 'Order placed: ' + choice;

      const img = document.createElement('img');
      img.alt = choice + ' photo';
      img.src = 'download (1).jpg'
      img.className = 'order-photo';


      msg.appendChild(img);

  });

});

