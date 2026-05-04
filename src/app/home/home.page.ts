import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {

  weight: number = 0;
  targetProtein: number = 0;
  totalProtein: number = 0;
  status: string = '';

  showFoods: boolean = false;

  foods = [
    { name: 'Telur', protein_per_unit: 6, unit: 'butir', qty: 0 },
    { name: 'Dada Ayam', protein_per_unit: 0.31, unit: 'gram', qty: 0 },
    { name: 'Daging Sapi', protein_per_unit: 0.26, unit: 'gram', qty: 0 },
    { name: 'Daging Salmon', protein_per_unit: 0.25, unit: 'gram', qty: 0 },
    { name: 'Tahu', protein_per_unit: 0.08, unit: 'gram', qty: 0 },
    { name: 'Tempe', protein_per_unit: 0.19, unit: 'gram', qty: 0 }
  ];

  // HITUNG TARGET + TAMPILKAN MAKANAN
  calculateTarget() {
    if (this.weight > 0) {
      this.targetProtein = this.weight * 2;
      this.showFoods = true;
    } else {
      this.targetProtein = 0;
      this.showFoods = false;
    }
  }

  // HITUNG TOTAL PROTEIN
  calculateTotal() {
    let total = 0;

    this.foods.forEach(food => {
      const qty = Number(food.qty) || 0;
      total += qty * food.protein_per_unit;
    });

    this.totalProtein = total;
    this.updateStatus();
  }

  // UPDATE STATUS
  updateStatus() {
    if (this.totalProtein >= this.targetProtein) {
      this.status = 'TERPENUHI ✅';
    } else {
      this.status = 'KURANG ❌';
    }
  }

  // RESET
  reset() {
    this.weight = 0;
    this.targetProtein = 0;
    this.totalProtein = 0;
    this.status = '';
    this.showFoods = false;

    this.foods.forEach(f => f.qty = 0);
  }
}