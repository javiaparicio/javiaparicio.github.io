import contact from '../data/contact.json';

const telegram = 'https://t.me/javiapariciofoto';

export const SITE = {
  url: 'https://javiapariciofoto.ch',
  brand: 'Javi Aparicio Foto',
  legalName: contact.business_name,
  owner: contact.owner,
  email: contact.email,
  phone: contact.phone,
  che: contact.che,
  address: contact.address,
  street: contact.street,
  city: contact.city,
  postalCode: contact.postal_code,
  country: contact.country,
  maps: 'https://maps.app.goo.gl/DaCMiAwSyeWQKWUCA',
  form: {
    action: 'https://api.web3forms.com/submit',
    /** Web3Forms public access key: safe in HTML; it only allows sending to the inbox set in Web3Forms. */
    accessKey: 'a17dad20-75d5-42d2-823f-735551133473',
  },
  emailSubject: 'Nachricht von javiapariciofoto.ch',
  social: [
    { name: 'Pixelfed', url: 'https://pixelfed.social/javifoto' },
    { name: 'Instagram', url: 'https://instagram.com/javiapariciofoto' },
    { name: 'Telegram', url: telegram },
  ],
  telegram,
  whatsapp: `https://wa.me/${contact.phone.replace(/[^\d]/g, '')}`,
  facebookDomainVerification: '0b6g28oc3e1znqczd2e0t4pv8zkwoy',
  ahrefsSiteVerification:
    '4704889a5ffe2bdc50576fc6ddee24b63e59ac71720cf5536d7a8fa7ed7c1723',
} as const;

export { contact };
