import L from "leaflet";
import { COMPLIANCE_STYLES, type ComplianceLevel } from "./compliance";

const icons = new Map<ComplianceLevel, L.DivIcon>();

/** A round map marker coloured by water quality rating. */
export function markerIcon(level: ComplianceLevel): L.DivIcon {
  let icon = icons.get(level);
  if (!icon) {
    icon = L.divIcon({
      className: "",
      html: `<span class="block size-5 rounded-full border-2 border-white shadow-md shadow-slate-900/30 ${COMPLIANCE_STYLES[level].dot}"></span>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -12],
    });
    icons.set(level, icon);
  }
  return icon;
}
