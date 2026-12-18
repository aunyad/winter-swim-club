const priceFormatter = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export const formatPrice = (pounds: number) => priceFormatter.format(pounds);

export const formatDistance = (miles: number) =>
  miles < 1 ? "under 1 mile" : `${miles.toFixed(1)} miles`;

export const describeSupervision = ({ lifeguarded }: { lifeguarded: boolean }) =>
  lifeguarded ? "Lifeguarded" : "Spotters, not lifeguards";
