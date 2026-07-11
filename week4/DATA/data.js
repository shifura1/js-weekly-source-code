// Oyera AUTO Service Bay - Business Data

const oyeraAutoServiceBay = {
  company: {
    name: "Oyera AUTO Service Bay",
    location: "Kampala, Uganda",
    phone: "+256-700-123456",
    email: "info@oyeraauto.com",
    founded: 2018
  },

  cars: [
    {
      id: 1,
      owner: "Ankunda Shifra",
      brand: "Toyota",
      model: "Corolla",
      year: 2022,
      plateNumber: "UB 456 KS",
      registrationDate: "2022-03-15",
      lastServiceDate: "2024-01-10"
    },
    {
      id: 2,
      owner: "Kato Joseph",
      brand: "Honda",
      model: "Civic",
      year: 2021,
      plateNumber: "UB 789 AB",
      registrationDate: "2021-06-20",
      lastServiceDate: "2024-02-05"
    },
    {
      id: 3,
      owner: "Nalwoga Grace",
      brand: "Ford",
      model: "Focus",
      year: 2023,
      plateNumber: "UB 234 XY",
      registrationDate: "2023-01-12",
      lastServiceDate: "2024-03-01"
    },
    {
      id: 4,
      owner: "Mugisha David",
      brand: "Mazda",
      model: "CX-5",
      year: 2020,
      plateNumber: "UB 567 MN",
      registrationDate: "2020-09-08",
      lastServiceDate: "2024-01-25"
    }
  ],

  services: [
    {
      id: 1,
      name: "Oil Change & Filter",
      description: "Engine oil and filter replacement",
      duration: "45 minutes",
      cost: 75000,
      currency: "UGX"
    },
    {
      id: 2,
      name: "Tire Rotation & Balance",
      description: "Rotate, balance and align tires",
      duration: "1 hour",
      cost: 120000,
      currency: "UGX"
    },
    {
      id: 3,
      name: "Brake Service",
      description: "Brake inspection and pad replacement",
      duration: "2 hours",
      cost: 250000,
      currency: "UGX"
    },
    {
      id: 4,
      name: "Air Filter Replacement",
      description: "Engine air filter replacement",
      duration: "30 minutes",
      cost: 50000,
      currency: "UGX"
    },
    {
      id: 5,
      name: "Battery Check & Replacement",
      description: "Battery testing and replacement if needed",
      duration: "30 minutes",
      cost: 200000,
      currency: "UGX"
    },
    {
      id: 6,
      name: "Vehicle Inspection",
      description: "Complete vehicle diagnostic check",
      duration: "1 hour",
      cost: 100000,
      currency: "UGX"
    },
    {
      id: 7,
      name: "Engine Flush & Coolant",
      description: "Radiator flush and coolant replacement",
      duration: "1.5 hours",
      cost: 150000,
      currency: "UGX"
    }
  ],

  parts: [
    {
      id: 1,
      name: "Oil Filter",
      brand: "Mobil",
      partNumber: "OF-001",
      price: 15000,
      quantity: 50
    },
    {
      id: 2,
      name: "Air Filter",
      brand: "Mann Filter",
      partNumber: "AF-002",
      price: 25000,
      quantity: 30
    },
    {
      id: 3,
      name: "Brake Pads",
      brand: "Brembo",
      partNumber: "BP-003",
      price: 85000,
      quantity: 20
    },
    {
      id: 4,
      name: "Spark Plugs (Set of 4)",
      brand: "NGK",
      partNumber: "SP-004",
      price: 40000,
      quantity: 40
    },
    {
      id: 5,
      name: "Car Battery",
      brand: "Exide",
      partNumber: "BAT-005",
      price: 200000,
      quantity: 15
    },
    {
      id: 6,
      name: "Wiper Blades",
      brand: "Bosch",
      partNumber: "WB-006",
      price: 30000,
      quantity: 25
    },
    {
      id: 7,
      name: "Engine Coolant (1L)",
      brand: "Castrol",
      partNumber: "EC-007",
      price: 35000,
      quantity: 60
    }
  ],

  mechanics: [
    {
      id: 1,
      name: "Kampire Moses",
      specialization: "Engine & Transmission",
      experience: "8 years",
      phone: "+256-701-111222",
      status: "Active"
    },
    {
      id: 2,
      name: "Ssemanda Paul",
      specialization: "Brake & Suspension",
      experience: "6 years",
      phone: "+256-702-222333",
      status: "Active"
    },
    {
      id: 3,
      name: "Kyama Grace",
      specialization: "Electrical & Battery",
      experience: "5 years",
      phone: "+256-703-333444",
      status: "Active"
    }
  ],

  appointments: [
    {
      id: 1,
      carId: 1,
      serviceId: 1,
      date: "2024-07-15",
      time: "09:00 AM",
      mechanicId: 1,
      status: "Scheduled"
    },
    {
      id: 2,
      carId: 2,
      serviceId: 3,
      date: "2024-07-16",
      time: "10:30 AM",
      mechanicId: 2,
      status: "Scheduled"
    },
    {
      id: 3,
      carId: 3,
      serviceId: 2,
      date: "2024-07-17",
      time: "02:00 PM",
      mechanicId: 1,
      status: "Pending"
    }
  ]
};

console.log("Oyera AUTO Service Bay - Business Data");
console.log(oyeraAutoServiceBay);
