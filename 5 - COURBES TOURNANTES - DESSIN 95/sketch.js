//  Yohan SENERET - yohan.seneret@edu.devinci.fr
//  Je suis parti du dessin étoile de base et j'ai transformé les pétales en formes plus complexes et colorées.
//  J'ai ajouté plusieurs couches de détails pour enrichir le dessin, en utilisant des couleurs vives et des formes variées.
//  Le résultat est un mandala complexe avec une riche palette de couleurs et de motifs.
 function setup() {
            createCanvas(800, 800);
            noLoop();
            angleMode(DEGREES);
        }

        function draw() {
            background(15, 5, 25);
            translate(width / 2, height / 2);

            // Couches de pétales externes - grandes formes
            for (let layer = 0; layer < 3; layer++) {
                let numPetals = 12 - layer * 2;
                let size = 180 - layer * 40;
                let rotation = layer * 15;
                
                for (let i = 0; i < numPetals; i++) {
                    push();
                    rotate((360 / numPetals) * i + rotation);
                    
                    // Dégradé de couleurs vives
                    if (layer === 0) {
                        fill(255, 20, 147, 200); // Rose magenta
                        stroke(255, 105, 180);
                    } else if (layer === 1) {
                        fill(138, 43, 226, 180); // Violet
                        stroke(186, 85, 211);
                    } else {
                        fill(0, 191, 255, 160); // Bleu cyan
                        stroke(30, 144, 255);
                    }
                    strokeWeight(2);
                    
                    // Pétale en forme de goutte allongée
                    beginShape();
                    for (let a = 0; a < 180; a += 5) {
                        let r = sin(a) * size;
                        let x = r * cos(a);
                        let y = r * sin(a);
                        vertex(x, y);
                    }
                    endShape(CLOSE);
                    pop();
                }
            }

            // Couche intermédiaire - formes moyennes
            for (let i = 0; i < 24; i++) {
                push();
                rotate((360 / 24) * i);
                translate(120, 0);
                
                let size = 45 + sin(i * 30) * 15;
                
                // Triangles et losanges colorés
                if (i % 2 === 0) {
                    fill(255, 215, 0, 200); // Or
                    stroke(255, 140, 0);
                    strokeWeight(2);
                    triangle(0, -size, -size/2, size/2, size/2, size/2);
                } else {
                    fill(0, 255, 127, 200); // Vert printemps
                    stroke(50, 205, 50);
                    strokeWeight(2);
                    quad(-size/3, 0, 0, -size/2, size/3, 0, 0, size/2);
                }
                pop();
            }

            // Petites formes détaillées autour
            for (let i = 0; i < 48; i++) {
                push();
                rotate((360 / 48) * i);
                translate(90, 0);
                
                let colors = [
                    [255, 0, 255], // Magenta
                    [0, 255, 255], // Cyan
                    [255, 255, 0], // Jaune
                    [255, 69, 0]   // Rouge-orange
                ];
                let col = colors[i % 4];
                fill(col[0], col[1], col[2], 220);
                noStroke();
                
                if (i % 3 === 0) {
                    circle(0, 0, 12);
                } else if (i % 3 === 1) {
                    rect(-6, -6, 12, 12);
                } else {
                    triangle(0, -8, -6, 4, 6, 4);
                }
                pop();
            }

            // Spirales internes
            for (let spiral = 0; spiral < 3; spiral++) {
                push();
                rotate(spiral * 120);
                noFill();
                strokeWeight(3);
                stroke(255, 20 + spiral * 80, 200 - spiral * 60, 180);
                
                beginShape();
                for (let a = 0; a < 720; a += 10) {
                    let r = a / 12;
                    let x = r * cos(a);
                    let y = r * sin(a);
                    vertex(x, y);
                }
                endShape();
                pop();
            }

            // Cœur central complexe
            for (let ring = 0; ring < 5; ring++) {
                let numShapes = 8 + ring * 4;
                let radius = 15 + ring * 12;
                
                for (let i = 0; i < numShapes; i++) {
                    let angle = (360 / numShapes) * i + ring * 10;
                    let x = radius * cos(angle);
                    let y = radius * sin(angle);
                    
                    push();
                    translate(x, y);
                    rotate(angle + 90);
                    
                    if (ring % 2 === 0) {
                        fill(255, 50, 150, 230);
                        stroke(255, 150, 200);
                    } else {
                        fill(100, 50, 255, 230);
                        stroke(150, 100, 255);
                    }
                    strokeWeight(1.5);
                    
                    let s = 8 - ring * 1;
                    if (i % 2 === 0) {
                        ellipse(0, 0, s * 1.5, s);
                    } else {
                        rect(-s/2, -s/2, s, s);
                    }
                    pop();
                }
            }

            // Centre absolu
            fill(255, 255, 255, 250);
            stroke(255, 215, 0);
            strokeWeight(3);
            circle(0, 0, 20);
            
            fill(255, 0, 200);
            noStroke();
            circle(0, 0, 10);
        }