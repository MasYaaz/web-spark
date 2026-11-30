---
category: Artikel Teknis
title: 'Membangun Monitoring Suhu Ruangan dengan ESP32 dan MQTT'
publishedAt: 2026-11-29
author: Divisi Internet of Things
readTime: 5 menit baca
cover: esp32-mqtt-cover.webp
excerpt: Panduan praktis menghubungkan sensor DHT22 pada mikrokontroler ESP32 ke broker MQTT untuk pemantauan data secara real-time.
---

Tulis paragraf pembuka artikel di sini secara ringkas dan langsung pada inti bahasan.

## Latar Belakang & Arsitektur Sistem

Gunakan subjudul (`##` dan `###`) untuk memecah tulisan panjang agar mudah dibaca. Hindari menggunakan `#` (H1) karena sudah dipakai oleh judul utama halaman.

- Poin daftar pertama
- Poin daftar kedua dengan **penekanan tebal**

## Implementasi Kode

```cpp
#include <WiFi.h>
#include <PubSubClient.h>

void setup() {
  Serial.begin(115200);
}
```

Tautan eksternal seperti [Dokumentasi Resmi ESP-IDF](https://docs.espressif.com) akan otomatis terbuka di tab baru.
