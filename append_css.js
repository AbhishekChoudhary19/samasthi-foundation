const fs = require('fs');
let css = fs.readFileSync('src/app/pages/home/home.css', 'utf8');
css += `

.milestone-section {
  padding: 60px 20px;
  overflow: hidden;
  background-color: #fcfcfd; 
}
.milestone-timeline {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 80px;
  margin-bottom: 80px;
  flex-wrap: wrap;
}
.milestone-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #d2e8db;
  z-index: 0;
}
.milestone-blob {
  position: relative;
  z-index: 1;
  width: 250px;
  height: 260px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 30px;
  text-align: left;
  transition: transform 0.4s ease;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  text-decoration: none;
}
.milestone-blob:hover {
  transform: scale(1.05) translateY(0) !important; 
}
.milestone-content {
  position: relative;
  z-index: 2;
}
.milestone-date {
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
  color: #8fa096;
  text-transform: uppercase;
  display: block;
}
.milestone-title {
  font-size: 22px;
  margin: 5px 0 10px;
  color: #0e3e21;
}
.milestone-desc {
  font-size: 13px;
  line-height: 1.5;
  color: #5a6e5c;
}
.milestone-icon {
  position: absolute;
  width: 40px;
  height: 40px;
  background-color: #0e3e21;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  z-index: 3;
}
.top-icon {
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
}
.bottom-icon {
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
}

@media (max-width: 900px) {
  .milestone-timeline {
    flex-direction: column;
    gap: 40px;
  }
  .milestone-line {
    top: 0; bottom: 0; left: 50%; width: 2px; height: auto;
  }
  .milestone-blob {
    transform: none !important;
    margin-top: 0 !important;
  }
  .top-icon, .bottom-icon {
    left: -20px;
    top: 50%;
    transform: translateY(-50%);
  }
}
`;

fs.writeFileSync('src/app/pages/home/home.css', css);
console.log('Appended milestone css.');
