<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aura Vilkišiūtė</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #fff; color: #000; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 20px; }
    nav a, nav button { margin-left: 15px; text-decoration: none; color: black; cursor: pointer; border: none; background: none; font-size: 16px; }
    nav button.active { font-weight: bold; text-decoration: underline; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; padding: 20px; }
    .grid img { width: 100%; height: 100%; object-fit: cover; }
    #contact { background: #f3f3f3; padding: 20px; margin: 20px; border-radius: 15px; }
  </style>
</head>
<body>

<header>
  <h1>Aura Vilkišiūtė</h1>
  <nav>
    <button class="active" onclick="filterPhotos('All')">All</button>
    <button onclick="filterPhotos('Concerts')">Concerts</button>
    <button onclick="filterPhotos('Fashion')">Fashion</button>
    <button onclick="filterPhotos('Documentary')">Documentary</button>
    <a href="#contact">Contact</a>
  </nav>
</header>

<div class="grid" id="photoGrid">
  <img src="photos/concert1.jpg" data-category="Concerts" alt="Concert">
  <img src="photos/fashion1.jpg" data-category="Fashion" alt="Fashion">
  <img src="photos/fashion2.jpg" data-category="Fashion" alt="Fashion">
  <img src="photos/fashion3.jpg" data-category="Fashion" alt="Fashion">
  <img src="photos/fashion4.jpg" data-category="Fashion" alt="Fashion">
  <img src="photos/doc1.jpg" data-category="Documentary" alt="Documentary">
  <img src="photos/other1.jpg" data-category="Other" alt="Other">
</div>

<section id="contact">
  <h2>Contact</h2>
  <p>Hello, I'm Aura, a photographer and videographer based in Vilnius, Lithuania. Started my path as a visual artist at 16 years old, creating short films and taking pictures of concerts in my hometown. Now, I'm studying photography and media art at the Academy of Arts in Vilnius. </p>
  <p>Email: <a href="mailto:vilkisiute.aura@gmail.com">vilkisiute.aura@gmail.com</a></p>
  <p>Instagram: <a href="https://instagram.com/raudonuoja" target="_blank">@raudonuoja</a></p>
</section>

<script>
function filterPhotos(category, event) {
  const buttons = document.querySelectorAll('nav button');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  const photos = document.querySelectorAll('#photoGrid img');
  photos.forEach(photo => {
    if (category === 'All' || photo.dataset.category === category) {
      photo.style.display = 'block';
    } else {
      photo.style.display = 'none';
    }
  });
}
</script>

</body>
</html>
