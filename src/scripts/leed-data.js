import _ from 'lodash';

export const leedCategories = {
  'sustainable-sites': {
    name: 'Sustainable Sites',
    maxPoints: 26,
    color: 'emerald',
    prerequisites: [
      {
        id: 'ss-prereq-1',
        name: 'Construction Activity Pollution Prevention',
        description: 'Reduce pollution from construction activities',
        required: true
      }
    ],
    credits: [
      {
        id: 'ss-credit-1',
        name: 'Site Selection',
        description: 'Avoid development of inappropriate sites',
        points: 1
      },
      {
        id: 'ss-credit-2',
        name: 'Development Density and Community Connectivity',
        description: 'Channel development to urban areas with existing infrastructure',
        points: 5
      },
      {
        id: 'ss-credit-3',
        name: 'Brownfield Redevelopment',
        description: 'Rehabilitate damaged sites where development is complicated',
        points: 1
      },
      {
        id: 'ss-credit-4-1',
        name: 'Alternative Transportation—Public Transportation Access',
        description: 'Reduce pollution and land development impacts from automobile use',
        points: 6
      },
      {
        id: 'ss-credit-4-2',
        name: 'Alternative Transportation—Bicycle Storage and Changing Rooms',
        description: 'Reduce pollution and land development impacts from automobile use',
        points: 1
      },
      {
        id: 'ss-credit-4-3',
        name: 'Alternative Transportation—Low-Emitting and Fuel-Efficient Vehicles',
        description: 'Reduce pollution and land development impacts from automobile use',
        points: 3
      },
      {
        id: 'ss-credit-4-4',
        name: 'Alternative Transportation—Parking Capacity',
        description: 'Reduce pollution and land development impacts from automobile use',
        points: 2
      },
      {
        id: 'ss-credit-5-1',
        name: 'Site Development—Protect or Restore Habitat',
        description: 'Conserve existing natural areas and restore damaged areas',
        points: 1
      },
      {
        id: 'ss-credit-5-2',
        name: 'Site Development—Maximize Open Space',
        description: 'Provide a high ratio of open space to development footprint',
        points: 1
      },
      {
        id: 'ss-credit-6-1',
        name: 'Stormwater Design—Quantity Control',
        description: 'Limit disruption of natural hydrology',
        points: 1
      },
      {
        id: 'ss-credit-6-2',
        name: 'Stormwater Design—Quality Control',
        description: 'Limit disruption and pollution of natural water flows',
        points: 1
      },
      {
        id: 'ss-credit-7-1',
        name: 'Heat Island Effect—Non-roof',
        description: 'Reduce heat islands to minimize impacts on microclimates',
        points: 1
      },
      {
        id: 'ss-credit-7-2',
        name: 'Heat Island Effect—Roof',
        description: 'Reduce heat islands to minimize impacts on microclimates',
        points: 1
      },
      {
        id: 'ss-credit-8',
        name: 'Light Pollution Reduction',
        description: 'Minimize light trespass from the building and site',
        points: 1
      }
    ]
  },
  
  'water-efficiency': {
    name: 'Water Efficiency',
    maxPoints: 10,
    color: 'blue',
    prerequisites: [
      {
        id: 'we-prereq-1',
        name: 'Water Use Reduction',
        description: 'Maximize water efficiency within buildings',
        required: true
      }
    ],
    credits: [
      {
        id: 'we-credit-1',
        name: 'Water Efficient Landscaping',
        description: 'Limit or eliminate the use of potable water for landscape irrigation',
        points: 4
      },
      {
        id: 'we-credit-2',
        name: 'Innovative Wastewater Technologies',
        description: 'Reduce generation of wastewater and potable water demand',
        points: 2
      },
      {
        id: 'we-credit-3',
        name: 'Water Use Reduction',
        description: 'Maximize water efficiency within buildings',
        points: 4
      }
    ]
  },
  
  'energy-atmosphere': {
    name: 'Energy & Atmosphere',
    maxPoints: 33,
    color: 'orange',
    prerequisites: [
      {
        id: 'ea-prereq-1',
        name: 'Fundamental Commissioning of Building Energy Systems',
        description: 'Verify that building energy systems are installed correctly',
        required: true
      },
      {
        id: 'ea-prereq-2',
        name: 'Minimum Energy Performance',
        description: 'Establish minimum level of energy efficiency',
        required: true
      },
      {
        id: 'ea-prereq-3',
        name: 'Fundamental Refrigerant Management',
        description: 'Reduce ozone depletion and support early compliance',
        required: true
      }
    ],
    credits: [
      {
        id: 'ea-credit-1',
        name: 'Optimize Energy Performance',
        description: 'Achieve increasing levels of energy performance',
        points: 19
      },
      {
        id: 'ea-credit-2',
        name: 'On-Site Renewable Energy',
        description: 'Encourage self-supply of renewable energy',
        points: 7
      },
      {
        id: 'ea-credit-3',
        name: 'Enhanced Commissioning',
        description: 'Begin commissioning process early in design',
        points: 2
      },
      {
        id: 'ea-credit-4',
        name: 'Enhanced Refrigerant Management',
        description: 'Reduce ozone depletion and global warming potential',
        points: 2
      },
      {
        id: 'ea-credit-5',
        name: 'Measurement and Verification',
        description: 'Provide for ongoing accountability of building energy consumption',
        points: 3
      }
    ]
  },
  
  'materials-resources': {
    name: 'Materials & Resources',
    maxPoints: 13,
    color: 'purple',
    prerequisites: [
      {
        id: 'mr-prereq-1',
        name: 'Storage and Collection of Recyclables',
        description: 'Facilitate reduction of waste generated by building occupants',
        required: true
      }
    ],
    credits: [
      {
        id: 'mr-credit-1-1',
        name: 'Building Reuse—Maintain Existing Walls, Floors and Roof',
        description: 'Extend life cycle of existing building stock',
        points: 3
      },
      {
        id: 'mr-credit-1-2',
        name: 'Building Reuse—Maintain Existing Interior Non-Structural Elements',
        description: 'Extend life cycle of existing building stock',
        points: 1
      },
      {
        id: 'mr-credit-2',
        name: 'Construction Waste Management',
        description: 'Divert construction and demolition debris from disposal',
        points: 2
      },
      {
        id: 'mr-credit-3',
        name: 'Materials Reuse',
        description: 'Reuse building materials and products',
        points: 2
      },
      {
        id: 'mr-credit-4',
        name: 'Recycled Content',
        description: 'Increase demand for building products with recycled content',
        points: 2
      },
      {
        id: 'mr-credit-5',
        name: 'Regional Materials',
        description: 'Increase demand for building materials extracted and manufactured locally',
        points: 2
      },
      {
        id: 'mr-credit-6',
        name: 'Rapidly Renewable Materials',
        description: 'Reduce use and depletion of finite raw materials',
        points: 1
      }
    ]
  },
  
  'indoor-quality': {
    name: 'Indoor Environmental Quality',
    maxPoints: 15,
    color: 'teal',
    prerequisites: [
      {
        id: 'eq-prereq-1',
        name: 'Minimum Indoor Air Quality Performance',
        description: 'Establish minimum indoor air quality performance',
        required: true
      },
      {
        id: 'eq-prereq-2',
        name: 'Environmental Tobacco Smoke (ETS) Control',
        description: 'Prevent exposure of building occupants to ETS',
        required: true
      }
    ],
    credits: [
      {
        id: 'eq-credit-1',
        name: 'Outdoor Air Delivery Monitoring',
        description: 'Provide capacity for ventilation system monitoring',
        points: 1
      },
      {
        id: 'eq-credit-2',
        name: 'Increased Ventilation',
        description: 'Provide additional outdoor air ventilation',
        points: 1
      },
      {
        id: 'eq-credit-3-1',
        name: 'Construction IAQ Management Plan—During Construction',
        description: 'Reduce indoor air quality problems from construction',
        points: 1
      },
      {
        id: 'eq-credit-3-2',
        name: 'Construction IAQ Management Plan—Before Occupancy',
        description: 'Reduce indoor air quality problems from construction',
        points: 1
      },
      {
        id: 'eq-credit-4-1',
        name: 'Low-Emitting Materials—Adhesives and Sealants',
        description: 'Reduce quantity of indoor air contaminants',
        points: 1
      },
      {
        id: 'eq-credit-4-2',
        name: 'Low-Emitting Materials—Paints and Coatings',
        description: 'Reduce quantity of indoor air contaminants',
        points: 1
      },
      {
        id: 'eq-credit-4-3',
        name: 'Low-Emitting Materials—Flooring Systems',
        description: 'Reduce quantity of indoor air contaminants',
        points: 1
      },
      {
        id: 'eq-credit-4-4',
        name: 'Low-Emitting Materials—Composite Wood and Agrifiber Products',
        description: 'Reduce quantity of indoor air contaminants',
        points: 1
      },
      {
        id: 'eq-credit-5',
        name: 'Indoor Chemical and Pollutant Source Control',
        description: 'Minimize exposure of building occupants to potentially hazardous particulates',
        points: 1
      },
      {
        id: 'eq-credit-6-1',
        name: 'Controllability of Systems—Lighting',
        description: 'Provide individual occupant control of lighting systems',
        points: 1
      },
      {
        id: 'eq-credit-6-2',
        name: 'Controllability of Systems—Thermal Comfort',
        description: 'Provide individual occupant control of thermal comfort systems',
        points: 1
      },
      {
        id: 'eq-credit-7-1',
        name: 'Thermal Comfort—Design',
        description: 'Provide comfortable thermal environment that supports productivity',
        points: 1
      },
      {
        id: 'eq-credit-7-2',
        name: 'Thermal Comfort—Verification',
        description: 'Provide for assessment of building occupant comfort',
        points: 1
      },
      {
        id: 'eq-credit-8-1',
        name: 'Daylight and Views—Daylight',
        description: 'Provide building occupants connection to outdoor environment',
        points: 1
      },
      {
        id: 'eq-credit-8-2',
        name: 'Daylight and Views—Views',
        description: 'Provide building occupants connection to outdoor environment',
        points: 1
      }
    ]
  },
  
  'innovation': {
    name: 'Innovation in Design',
    maxPoints: 6,
    color: 'pink',
    prerequisites: [],
    credits: [
      {
        id: 'id-credit-1',
        name: 'Innovation in Design',
        description: 'Provide design teams and projects flexibility to be awarded points for exceptional performance',
        points: 5
      },
      {
        id: 'id-credit-2',
        name: 'LEED Accredited Professional',
        description: 'Support and encourage design integration required by LEED',
        points: 1
      }
    ]
  },
  
  'regional-priority': {
    name: 'Regional Priority',
    maxPoints: 4,
    color: 'indigo',
    prerequisites: [],
    credits: [
      {
        id: 'rp-credit-1',
        name: 'Regional Priority Credit',
        description: 'Provide incentive for achievement of credits that address geographically-specific environmental priorities',
        points: 4
      }
    ]
  }
};

export class LEEDCalculator {
  constructor() {
    this.progress = this.loadProgress();
    this.currentCategory = 'sustainable-sites';
  }

  loadProgress() {
    const saved = localStorage.getItem('leed-progress');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // Initialize empty progress
    const progress = {};
    _.forEach(leedCategories, (category, key) => {
      progress[key] = {
        prerequisites: {},
        credits: {}
      };
      
      _.forEach(category.prerequisites, prereq => {
        progress[key].prerequisites[prereq.id] = false;
      });
      
      _.forEach(category.credits, credit => {
        progress[key].credits[credit.id] = 0;
      });
    });
    
    return progress;
  }

  saveProgress() {
    localStorage.setItem('leed-progress', JSON.stringify(this.progress));
  }

  getTotalPoints() {
    let total = 0;
    _.forEach(leedCategories, (category, categoryKey) => {
      _.forEach(category.credits, credit => {
        total += this.progress[categoryKey].credits[credit.id] || 0;
      });
    });
    return total;
  }

  getCategoryPoints(categoryKey) {
    const category = leedCategories[categoryKey];
    let earned = 0;
    
    _.forEach(category.credits, credit => {
      earned += this.progress[categoryKey].credits[credit.id] || 0;
    });
    
    return {
      earned,
      possible: category.maxPoints,
      percentage: Math.round((earned / category.maxPoints) * 100)
    };
  }

  getCertificationLevel(points) {
    if (points >= 80) return { level: 'Platinum', color: 'gray-800', next: null };
    if (points >= 60) return { level: 'Gold', color: 'yellow-400', next: { level: 'Platinum', points: 80 - points } };
    if (points >= 50) return { level: 'Silver', color: 'gray-400', next: { level: 'Gold', points: 60 - points } };
    if (points >= 40) return { level: 'Certified', color: 'green-500', next: { level: 'Silver', points: 50 - points } };
    return { level: 'Not Certified', color: 'gray-300', next: { level: 'Certified', points: 40 - points } };
  }

  updateCredit(categoryKey, creditId, points) {
    if (!this.progress[categoryKey]) {
      this.progress[categoryKey] = { prerequisites: {}, credits: {} };
    }
    
    this.progress[categoryKey].credits[creditId] = points;
    this.saveProgress();
  }

  updatePrerequisite(categoryKey, prereqId, completed) {
    if (!this.progress[categoryKey]) {
      this.progress[categoryKey] = { prerequisites: {}, credits: {} };
    }
    
    this.progress[categoryKey].prerequisites[prereqId] = completed;
    this.saveProgress();
  }

  reset() {
    localStorage.removeItem('leed-progress');
    this.progress = this.loadProgress();
  }

  exportData() {
    const totalPoints = this.getTotalPoints();
    const certification = this.getCertificationLevel(totalPoints);
    
    const report = {
      timestamp: new Date().toISOString(),
      totalPoints,
      certification: certification.level,
      categories: {}
    };
    
    _.forEach(leedCategories, (category, key) => {
      const categoryPoints = this.getCategoryPoints(key);
      report.categories[key] = {
        name: category.name,
        ...categoryPoints,
        prerequisites: _.mapValues(this.progress[key].prerequisites, Boolean),
        credits: this.progress[key].credits
      };
    });
    
    return report;
  }
}
