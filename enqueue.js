let queue = [];

function updateQueueDisplay() {
  const queueContainer = document.getElementById('queue');
  queueContainer.innerHTML = '';
  queue.forEach((item, index) => {
    const listItem = document.createElement('li');
    listItem.textContent = `${index + 1}. ${item}`;
    queueContainer.appendChild(listItem);
  });
}

function enqueue() {
  const input = document.getElementById('queueInput');
  const value = input.value.trim();
  if (value) {
    queue.push(value);
    input.value = '';
    updateQueueDisplay();
    document.getElementById("result").innerHTML= "Data inserted sucessfull";
   
  } else {
    alert('Please enter a value to enqueue.');
  }
}

function dequeue() {
  if (queue.length > 0) {
    queue.shift();
    updateQueueDisplay();
    document.getElementById("result").innerHTML= "Data deleted sucessfull";

  } else {
    alert('Queue is empty.');
  }
}


updateQueueDisplay();

document.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("inserting").click();

    }

    else if (event.key === "Backspace") {
        event.preventDefault();
        document.getElementById("deleting").click();
    }

});


