

// helpers/account.ts

type EnvType = 'sit' | 'uat' | 'prod';
type AuthType = 'single' | 'multi';

const ENV = (process.env.TEST_ENV as EnvType) || 'uat';

// Account mapping per environment & auth type
const accountMap: Record<
  EnvType,
  {
    single: { source: string; destination: string };
    multi: { source: string; destination: string };
  }
> = {
  sit: {
    single: {
      source: 'Tabungan SIT Source',
      destination: 'Tabungan SIT Destination',
    },
    multi: {
      source: 'Tabungan SIT Multi Source',
      destination: 'Tabungan SIT Multi Destination',
    },
  },
  uat: {
    single: {
      source: 'Tabungan BTN Batara1401 5001',
      destination: 'Tabungan BTN Siap1401 5400 1995 4Rp',
    },
    multi: {
      source: 'Tabungan BTN Prima1401 7000 1122',
      destination: 'Tabungan BTN Pensiun1401 7100 2233',
    },
  },
  prod: {
    single: {
      source: 'Tabungan orang kaya5460 1880',
      destination: 'IRSALINA SANTI KHASA0006 2015 9018',
    },
    multi: {
      source: 'Tabungan BTN Prioritas5400 8888',
      destination: 'Tabungan BTN Platinum5400 7777',
    },
  },
};

export function getEnv(): EnvType {
  console.log(`🌍 Running in ${ENV.toUpperCase()} environment`);
  return ENV;
}

export function getAccountNames(authType: AuthType) {
  const env = getEnv();
  return accountMap[env][authType];
}
