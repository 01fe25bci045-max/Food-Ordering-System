
async function loadFoods() {
    const response = await fetch("/foods");
    const foods = await response.json();

    const foodList = document.getElementById("foodList");
    foodList.innerHTML = "";

    foods.forEach(food => {
        foodList.innerHTML += `
            <div class="food-item">
                <h3>${food.food_name}</h3>
                <p>Category: ${food.category || ""}</p>
                <p>Price: ₹${food.price}</p>
                <p>Description: ${food.description || ""}</p>
                <p>Availability: ${food.availability ? "Available" : "Not Available"}</p>

                <button onclick="editFood('${food._id}', '${food.food_name}', '${food.category || ""}', ${food.price || 0}, '${food.description || ""}')">Edit</button>

                <button onclick="deleteFood('${food._id}')">Delete</button>
            </div>
        `;
    });
}

async function addFood() {
    const food = {
        food_name: document.getElementById("food_name").value,
        category: document.getElementById("category").value,
        price: Number(document.getElementById("price").value),
        description: document.getElementById("description").value
    };

    if (!food.food_name.trim()) {
        alert("Please enter food name");
        return;
    }

    await fetch("/foods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(food)
    });

    alert("Food Added Successfully!");
    document.querySelectorAll("input").forEach(input => input.value = "");
    loadFoods();
}

async function editFood(id, name, category, price, description) {
    const newName = prompt("Enter Food Name:", name);
    if (newName === null) return;

    const newPrice = prompt("Enter Price:", price);
    if (newPrice === null) return;

    await fetch("/foods/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            food_name: newName,
            category: category,
            price: Number(newPrice),
            description: description
        })
    });

    alert("Food Updated Successfully!");
    loadFoods();
}

async function deleteFood(id) {
    if (!confirm("Are you sure you want to delete this food?")) return;

    await fetch("/foods/" + id, {
        method: "DELETE"
    });

    alert("Food Deleted Successfully!");
    loadFoods();
}

loadFoods();
