import { Component} from '@angular/core';
import {
  IgxDataChartComponent,
  IgxCategoryYAxisComponent,
  IgxNumericXAxisComponent,
  IgxAssigningCategoryStyleEventArgs,
  IgxCalloutLayerComponent,
  IgxRangeBarSeriesComponent,
  IgxDataChartInteractivityModule,
} from 'igniteui-angular-charts';

@Component({
  selector: 'app-root',
  imports: [
    IgxDataChartComponent,
    IgxCategoryYAxisComponent,
    IgxNumericXAxisComponent,
    IgxCalloutLayerComponent,
    IgxRangeBarSeriesComponent,
    IgxDataChartInteractivityModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly projectStartDate = new Date(2026, 11, 1);

  public ganttItems: { task: string; start: number; end: number; center: number; yPosition: number; durationLabel: string; color?: string }[] = [
    { task: '要件定義', start: 1, end: 4, center: 2.5, yPosition: 0.25, durationLabel: '3日', color: '#00695C' },
    { task: '設計', start: 3, end: 7, center: 5, yPosition: 1.25, durationLabel: '4日', color: '#00838F' },
    { task: '実装', start: 6, end: 12, center: 9, yPosition: 2.25, durationLabel: '6日', color: '#1565C0' },
    { task: 'テスト', start: 11, end: 15, center: 13, yPosition: 3.25, durationLabel: '4日', color: '#6A1B9A' },
    { task: 'リリース', start: 16, end: 18, center: 17, yPosition: 4.25, durationLabel: '2日', color: '#EF6C00' }
  ];
  
  public onAssigningCategoryStyle(event: { sender: unknown; args: IgxAssigningCategoryStyleEventArgs }): void {
    const index = event.args.startIndex;
    if (index < 0) {
      return;
    }
    const color = this.ganttItems[index]?.color;
    if (color) {
      event.args.fill = color;
      event.args.stroke = color;
    }
  }

  public offsetToDate(offsetDays: number): string {
    const date = new Date(this.projectStartDate);
    date.setDate(this.projectStartDate.getDate() + Math.round(offsetDays));
    return date.toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' });
  }

  public formatXAxisAsDate = (value: unknown): string => {
    const offsetDays = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(offsetDays) ? this.offsetToDate(offsetDays) : '';
  };
}
