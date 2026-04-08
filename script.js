// 1. Ask your running Java server for the data
fetch('https://porsche-api.onrender.com/api/cars')
    .then(response => response.json()) // 2. Convert it from raw text
    .then(cars => {
        // 3. Find the empty box on our webpage
        const container = document.getElementById('car-container');
        
        // 4. Loop through every car in the database
        cars.forEach(car => {
            // Create a new visual card for the car
            const card = document.createElement('div');
            card.className = 'car-card';
            card.innerHTML = `
                <h2>${car.model}</h2>
                <p><strong>Engine:</strong> ${car.engine}</p>
                <p><strong>Horsepower:</strong> ${car.horsepower} HP</p>
                <p><strong>Price:</strong> ${car.price}</p>
            `;
            // Put the card inside the box
            container.appendChild(card);
        });
    })
    .catch(error => console.error('Make sure your Java server is running!', error));