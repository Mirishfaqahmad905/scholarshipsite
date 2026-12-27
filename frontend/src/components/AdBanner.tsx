import React from 'react';

interface AdBannerProps {
  placement: string;
  className?: string;
}

// Placeholder sponsored banners were removed for AdSense review.
// Real advertising should only be rendered by Google AdSense after approval.
export const AdBanner: React.FC<AdBannerProps> = () => null;
