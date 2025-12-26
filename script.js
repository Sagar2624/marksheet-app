let students = [];
let selectedStudent = null;
let photoData = "";

photo.onchange = (e) => {
  const reader = new FileReader();
  reader.onload = () => (previewImg.src = reader.result);
  reader.readAsDataURL(e.target.files[0]);
  reader.onloadend = () => { photoData = reader.result; };
};

function saveData() {
  const s = {
    name: name.value,
    class: class.value,
    roll: roll.value,
    m1: m1.value, m2: m2.value, m3: m3.value, m4: m4.value, m5: m5.value,
    photo: photoData,
  };
  students.push(s);
  alert("Student saved!");
}

function searchStudent() {
  const q = searchInput.value.toLowerCase();
  let html = "";
  students.filter((s) => s.name.toLowerCase().includes(q)).forEach((s) => {
    html += `<div style='padding:10px; border:1px solid #ccc; margin-top:5px; cursor:pointer' onclick='selectStudent("${s.name}")'>${s.name} - Class ${s.class}</div>`;
  });
  results.innerHTML = html;
}

function selectStudent(name) {
  selectedStudent = students.find((s) => s.name === name);
  alert("Selected: " + name);
}

function generatePDF() {
  if (!selectedStudent) { alert("Select a student first"); return; }

  const c = document.getElementById("marksheetPreview");
  const ctx = c.getContext("2d");
  const bg = new Image();
  bg.src = "assets/template.png";

  bg.onload = () => {
    c.width = 900; c.height = 1250;
    ctx.drawImage(bg, 0, 0, 900, 1250);

    ctx.font = "24px Arial";
    ctx.fillText("Ruchika International School", 250, 150);

    ctx.font = "20px Arial";
    ctx.fillText("Name: " + selectedStudent.name, 100, 250);
    ctx.fillText("Class: " + selectedStudent.class, 100, 300);
    ctx.fillText("Roll No: " + selectedStudent.roll, 100, 350);

    ctx.fillText("English: " + selectedStudent.m1, 100, 500);
    ctx.fillText("Maths: " + selectedStudent.m2, 100, 550);
    ctx.fillText("Science: " + selectedStudent.m3, 100, 600);
    ctx.fillText("SST: " + selectedStudent.m4, 100, 650);
    ctx.fillText("Hindi: " + selectedStudent.m5, 100, 700);

    const total = Number(selectedStudent.m1)+Number(selectedStudent.m2)+Number(selectedStudent.m3)+Number(selectedStudent.m4)+Number(selectedStudent.m5);
    const percent = (total/5).toFixed(2);

    ctx.fillText("Total: " + total, 100, 760);
    ctx.fillText("Percentage: " + percent + "%", 100, 810);

    if (selectedStudent.photo) {
      const p = new Image();
      p.src = selectedStudent.photo;
      p.onload = () => { ctx.drawImage(p, 650, 230, 150, 170); };
    }
  };
}
