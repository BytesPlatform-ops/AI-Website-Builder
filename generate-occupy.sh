#!/bin/bash

cd "/Users/bytes/Desktop/website builder"

curl -s -X POST http://localhost:5000/api/site/generate \
  -F "businessName=OCCUPY" \
  -F "tagline=Redefining the Edge of Digital Couture" \
  -F "about=OCCUPY is an avant-garde design collective sitting at the intersection of high fashion and digital surrealism. We create tactile, immersive experiences and physical collections that challenge traditional silhouettes. Our work is defined by metallic textures, sharp contrasts, and a brutalist approach to modern luxury." \
  -F 'services=["Digital Couture Design", "Avant-Garde Brand Identity", "Immersive Web Experiences", "3D Apparel Rendering", "Creative Direction"]' \
  -F 'contactInfo={"email":"studio@occupy.design","phone":"+44 20 7946 0123","address":"Studio 09, The Brutalist Block, London E1","hours":"By Appointment Only"}' \
  -F 'socialLinks={"instagram":"https://instagram.com/occupy_vanguard","twitter":"https://x.com/occupy_tech"}' \
  -F "templateId=portfolio" \
  -F "logo=@photos/logo.png" \
  -F "heroImage=@photos/hero.png" \
  -F "aboutImage=@photos/about.png" \
  -F "galleryImage0=@photos/gallery.png"
