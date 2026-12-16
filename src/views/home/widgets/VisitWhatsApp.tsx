import React from 'react';
import { WhatsAppLauncher } from '../../../core/helpers/whatsappHelper';
import { CustomStatusCard } from '../../../core/widgets/CustomStatusCard';

export const VisitWhatsApp: React.FC = () => {
  return (
    <CustomStatusCard
      logoPath="/assets/icons/whatsApp.png"
      text="Reach out on WhatsApp"
      backgroundColor="#edfcf3"
      onTap={() => WhatsAppLauncher.launch()}
    />
  );
};
