"use client";

import { useLayoutEffect, useState } from "react";
import { MapContainer, type MapContainerProps } from "react-leaflet";

/**
 * A `MapContainer` that is torn down while its route is hidden and rebuilt when it is shown again.
 *
 * With `cacheComponents`, Next.js keeps routes you navigate away from inside React `<Activity>`,
 * which runs Effect cleanups on hide and re-runs the Effects on show. `MapContainer` removes its
 * Leaflet map in a cleanup but only creates one on first mount, so on return its layers would be
 * re-added to a destroyed map ("this.getPane() is undefined"). Unmounting it on hide avoids that.
 */
export function ActivitySafeMapContainer(props: MapContainerProps) {
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    // Effects are the only signal that Activity has shown the route again.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    return () => setVisible(false);
  }, []);

  return visible ? <MapContainer {...props} /> : null;
}
