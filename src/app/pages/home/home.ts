import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';

declare var pannellum: any;

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  @ViewChild('panoramaContainer') panoramaContainer!: ElementRef;

  ngAfterViewInit() {
    pannellum.viewer(this.panoramaContainer.nativeElement, {
      default: {
        firstScene: 'hotel',
        author: 'unknown',
      },
      scenes: {
        hotel: {
          title: 'pic 1',
          type: 'equirectangular',
          panorama: '/assets/panorama1.jpg',
          "minPitch": -60,
          "maxPitch": 60,
          hfov: 110,
          pitch: -3,
          yaw: 117,
          hotSpots: [
            {
              text: 'city',
              pitch: 2.1,
              yaw: 132,
              type: 'scene',
              sceneId: 'city',
            },
          ],
        },
        city: {
          title: 'Pic 2',
          type: 'equirectangular',
          panorama: '/assets/panorama2.jpg',
          "minPitch": -60,
          "maxPitch": 60,
          hfov: 110,
          pitch: -3,
          yaw: 117,
          hotSpots: [
            {
              type: 'scene',
              sceneId: 'hotel',
              text: 'hotel',
              pitch: 0.6,
              yaw: 132,
            },
            {
              type: 'info',
              text: 'Bank',
              pitch: -2,
              yaw: 80,
            },
          ],
        },
      },
    });
  }
}
