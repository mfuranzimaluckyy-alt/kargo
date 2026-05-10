export const generateTrackingNumber = () => {
  return "TRK-" + Math.floor(100000 + Math.random() * 900000);
};