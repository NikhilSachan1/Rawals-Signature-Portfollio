import { Component } from '@angular/core';
import { Icon, IconName } from '../../shared/icon/icon';
import { Photo } from '../../shared/photo/photo';

@Component({
  selector: 'app-why-choose',
  imports: [Icon, Photo],
  templateUrl: './why-choose.html',
  styleUrl: './why-choose.css',
})
export class WhyChoose {
  protected readonly reasons: { icon: IconName; title: string; text: string }[] = [
    { icon: 'leaf', title: 'Direct from Farm', text: 'We buy from farmers ourselves, with no middlemen, for maximum freshness.' },
    { icon: 'check', title: 'Farm Fresh Quality', text: 'Every lot is checked for colour, aroma and cleanliness before packing.' },
    { icon: 'factory', title: 'Farm to Pack', text: 'From farm to hygienic processing, we oversee the entire journey.' },
    { icon: 'truck', title: 'Straight to You', text: 'Fresh stock in 25 kg or 50 kg sacks, sent from Indore to your location.' },
  ];
}
