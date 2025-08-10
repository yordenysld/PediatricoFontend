export interface ServerDashBoard { 
        totalRAM: string, 
        freeRAM: string, 
        cpu: { 
          manufacturer: string, 
          brand: string, 
          speed: number, 
          cores: number, 
          physicalCores: number, 
          technology: number
        }, 
        disks: {
          device: string, 
          type: string, 
          size: string, 
          used: string, 
          available: string 
        }[]
    }
