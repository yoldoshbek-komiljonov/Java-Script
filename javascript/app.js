let ism = "Sevinch";
let vazifalar = ["Dars", "Sport", "Kitob"];
let bajarilgan = [true, false, true];

console.log("Tracker:", ism);

for (let i = 0; i < vazifalar.length; i++) {
  if (bajarilgan[i]) {
    console.log(vazifalar[i] + " - bajarildi ✅");
  } else {
    console.log(vazifalar[i] + " - bajarilmadi ❌");
  }
}

console.log("Kuzatuv tugadi");