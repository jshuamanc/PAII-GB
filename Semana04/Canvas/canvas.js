const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

ctx.fillStyle = '#00ff00';
ctx.fillRect(13, 59, 155, 185);
ctx.strokeStyle = 'blue';
ctx.lineWidth = 2;
ctx.strokeRect(13, 59, 155, 185);

ctx.beginPath();
ctx.moveTo(199, 11);
ctx.lineTo(121, 214);
ctx.lineTo(278, 214);
ctx.closePath();
ctx.fillStyle = 'rgba(0, 0, 255, 0.5)';
ctx.fill();
ctx.strokeStyle = 'blue';
ctx.stroke();

ctx.beginPath();
ctx.arc(307, 214, 77, 0, 2 * Math.PI);
ctx.fillStyle = 'red';
ctx.fill();

