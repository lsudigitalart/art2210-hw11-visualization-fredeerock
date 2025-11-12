let grades;

function preload() {
  grades = loadTable("grades.csv")
}

function setup() {
  createCanvas(400, 400);

  print(grades.getRowCount());

  for(let i = 0; i < grades.getRowCount(); i++) {
    print(grades.get(i, 0));
    print(grades.get(i, 1));

    if(grades.get(i, 1) == "A-") {
      fill(255, 0, 0, 100)
      ellipse(width/2, height/2, 50);
    }

    if(grades.get(i, 1) == "A") {
      fill(0, 255, 0, 100)
      ellipse(width/2, height/2, 150);
    }

    if(grades.get(i, 1) == "A+") {
      fill(0, 0, 255, 100)
      ellipse(width/2, height/2, 250);
    }
  }

}

function draw() {

}
