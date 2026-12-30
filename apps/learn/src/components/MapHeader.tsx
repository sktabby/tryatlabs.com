import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import { BackToMap } from './BackToMap';

// Shared sub-header for every map/lesson screen: breadcrumb trail on the left,
// persistent "back to map" control on the right.
export function MapHeader({
  crumbs,
  backTo,
  backLabel,
}: {
  crumbs: Crumb[];
  backTo: string;
  backLabel?: string;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
      <Breadcrumbs items={crumbs} />
      <BackToMap to={backTo} label={backLabel} />
    </div>
  );
}
