import { ChangeDetectionStrategy, Component } from '@angular/core';

import { StubPageComponent } from '../../../../shared/components/stub-page/stub-page.component';

@Component({
  selector: 'app-leads-suppression',
  standalone: true,
  imports: [StubPageComponent],
  template: `
    <app-stub-page
      title="leads.suppression.title"
      subtitle="leads.suppression.subtitle"
      icon="block"
      emptyMessage="leads.suppression.placeholderMessage"
      emptyHelp="leads.suppression.placeholderHelp" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeadsSuppressionComponent {}
