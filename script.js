async function predictSpam() {
    const text = document.getElementById("message").value;
    const result = document.getElementById("result");

    if (text.trim() === "") {
        result.innerHTML = "กรุณาใส่ข้อความ";
        result.style.color = "orange";
        return;
    }

    // fetch from api
    const response = await fetch("https://034a-202-28-119-68.ngrok-free.app/predict", {
        method: "POST",
        body: JSON.stringify({message: text}),
        headers: {
            "Content-Type": "application/json"
        }
    })

    console.log(JSON.stringify({message: text}))
    const predicted = await response.json()

    // 🔥 จำลองผลลัพธ์ (ไว้เปลี่ยนเป็น API ภายหลัง)
    if (predicted.prediction.prediction == "spam") {
        result.innerHTML = "⚠️ SPAM";
        result.style.color = "red";
    } else {
        result.innerHTML = "✅ ไม่ใช่สแปม";
        result.style.color = "green";
    }


}

