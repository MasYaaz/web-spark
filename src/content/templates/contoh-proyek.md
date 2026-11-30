---
title: Smart Greenhouse Monitoring System
author: Tim Riset IoT SPARK
category: Internet of Things
year: '2026'
status: Selesai
tags:
  - ESP32
  - LoRaWAN
  - SvelteKit
  - InfluxDB
summary: Sistem pemantauan kelembapan tanah, intensitas cahaya, dan otomasi penyiraman berbasis LoRaWAN untuk lahan pertanian kampus.
cover: smart-greenhouse-cover.webp
gallery:
  - smart-greenhouse-1.webp
  - smart-greenhouse-2.webp
visual: cube
members:
  - Andi Pratama (Hardware & Firmware)
  - Siti Rahmawati (Backend & Cloud)
  - Dimas Saputra (Frontend Dashboard)
repoUrl: https://github.com/spark-community/smart-greenhouse
demoUrl: https://greenhouse-demo.spark.or.id
---

## Ringkasan Masalah

Jelaskan permasalahan nyata yang melatarbelakangi pembuatan proyek ini serta tujuan yang ingin dicapai.

## Arsitektur & Cara Kerja

1. **Node Sensor:** Mengumpulkan data kelembapan tanah dan suhu udara setiap 5 menit.
2. **Gateway LoRa:** Meneruskan paket data jarak jauh menuju server lokal tanpa bergantung pada Wi-Fi lapangan.
3. **Dashboard Web:** Menampilkan grafik historis dan pemicu aktuator pompa air secara otomatis.

## Hasil & Evaluasi

Tuliskan hasil pengujian purwarupa, akurasi sensor, atau rencana pengembangan tahap berikutnya.
