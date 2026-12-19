import AstronautCount from '@/services/AstronautCount'
import AstronautType from '@/services/enum/AstronautType'

/**
 * Astronaut count from [engineers, technicians, scientists]
 */
export default function mockAstronautCount(engineer = 0, technician = 0, scientist = 0) : AstronautCount {
  return { [AstronautType.ENGINEER]: engineer, [AstronautType.TECHNICIAN]: technician, [AstronautType.SCIENTIST]: scientist }
}
