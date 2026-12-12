import type { ReactNode } from "react";

const googleMapsUrl =
  "https://www.google.com/maps/place/Dasaiah+plaza/@17.4684608,78.4266693,17z/data=!4m15!1m8!3m7!1s0x3bcb910077117c55:0x3e22b9aeca116b92!2sDasaiah+plaza!8m2!3d17.4685288!4d78.4265755!10e5!16s%2Fg%2F11yv6rzg_j!3m5!1s0x3bcb910077117c55:0x3e22b9aeca116b92!8m2!3d17.4685288!4d78.4265755!16s%2Fg%2F11yv6rzg_j?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D";

const appleMapsUrl =
  "https://maps.apple.com/?ll=17.4685288,78.4265755&q=Dasaiah%20Plaza";

function isAppleMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

export default function AddressMapLink({ children }: { children: ReactNode }) {
  return (
    <a href={isAppleMobileDevice() ? appleMapsUrl : googleMapsUrl}>
      {children}
    </a>
  );
}
