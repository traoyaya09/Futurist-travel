import React from 'react'

export default function Contact() {
  return (

    <div class="contact">
        <div class="row">
            <iframe class="map" src="https://gaode.com/search?id=B02CF00C77&city=420303&geoobj=115.621223%7C39.340065%7C118.234763%7C40.539816&query_type=IDQ&query=%E6%B9%96%E5%8C%97%E6%B1%BD%E8%BD%A6%E5%B7%A5%E4%B8%9A%E5%AD%A6%E9%99%A2&zoom=8.75" ></iframe>
        </div>

        <div class="grid">

            <div class="box" data-aos="fade-up">
                <i class="fas fa-phone"></i>
                <h3>phone number</h3>
                <a href="tel:+86 177-7193-1748">+86 177-7193-1748</a>
                <a href="tel: +86 182-4008-1487"> +86 182-4008-1487</a>
            </div>

            <div class="box" data-aos="fade-up">
                <i class="fas fa-envelope"></i>
                <h3>email address</h3>
                <a href="mailto:traoyaya09@gmail.com">traoyaya09@gmail.com</a>
                <a href="mailto:yt21savag@gmail.com">yt21savag@gmail.com</a>
            </div>

            <div class="box" data-aos="fade-up">
                <i class="fas fa-map-marker-alt"></i>
                <h3>office address</h3>
                <a href="#">shiyan, china -hubei university of automotive technology</a>
            </div>

        </div>
    </div>
)

}
