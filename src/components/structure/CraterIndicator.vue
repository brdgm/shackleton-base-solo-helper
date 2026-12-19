<template>
  <svg class="crater" viewBox="-64 -64 128 128" xmlns="http://www.w3.org/2000/svg">
    <title>{{t('craterIndicator.title', {triangle:t(`craterIndicator.triangle.${triangle}`), arrow:t(`craterIndicator.arrow.${arrow}`)})}}</title>
    <template v-if="sector">
      <polygon :points="sectorPoints" class="hex highlight" stroke-width="3"/>
    </template>
    <template v-else>
      <circle r="51" class="rim"/>
      <polygon v-for="hex in hexes" :key="hex.key" :points="hex.points" class="hex" :class="{highlight:hex.highlight}"/>
    </template>
    <path :d="arrowPath" class="arrow-outline"/>
    <path :d="arrowPath" class="arrow-line"/>
    <polygon :points="arrowHeadPoints" class="arrow-head"/>
    <polygon :points="trianglePoints" class="triangle"/>
  </svg>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ArrowDirection from '@/services/enum/ArrowDirection'
import TrianglePosition from '@/services/enum/TrianglePosition'

/** Angle in degrees, clockwise from the top */
const TRIANGLE_ANGLE : Record<TrianglePosition, number> = {
  [TrianglePosition.LEFT]: 300,
  [TrianglePosition.CENTER]: 180,
  [TrianglePosition.RIGHT]: 60
}
const HEX_SIZE = 11
const HEX_RADIUS = 2
const SECTOR_SIZE = 44
const ARROW_RADIUS = 34
/** Start and end of the arrow relative to the triangle */
const ARROW_START = 22
const ARROW_END = 105

/**
 * Crater with the triangle and the arrow of a solo Action card, the row facing the triangle is highlighted.
 * Alternatively a single sector, if triangle and arrow are used in relation to it.
 */
export default defineComponent({
  name: 'CraterIndicator',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    triangle: {
      type: String as PropType<TrianglePosition>,
      required: true
    },
    arrow: {
      type: String as PropType<ArrowDirection>,
      required: true
    },
    sector: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    triangleAngle() : number {
      return TRIANGLE_ANGLE[this.triangle]
    },
    direction() : number {
      return this.arrow == ArrowDirection.CLOCKWISE ? 1 : -1
    },
    hexes() : Hex[] {
      const rowDirection = getPoint(this.triangleAngle, Math.sqrt(3) * HEX_SIZE)
      const hexes : Hex[] = []
      for (let q = -HEX_RADIUS; q <= HEX_RADIUS; q++) {
        for (let r = Math.max(-HEX_RADIUS, -q - HEX_RADIUS); r <= Math.min(HEX_RADIUS, -q + HEX_RADIUS); r++) {
          const x = HEX_SIZE * 1.5 * q
          const y = HEX_SIZE * Math.sqrt(3) * (r + q / 2)
          // on the line through the center in direction of the triangle
          const highlight = Math.abs(x * rowDirection.y - y * rowDirection.x) < 1
          hexes.push({ key: `${q}/${r}`, points: getHexPoints(x, y, HEX_SIZE), highlight })
        }
      }
      return hexes
    },
    sectorPoints() : string {
      return getHexPoints(0, 0, SECTOR_SIZE)
    },
    trianglePoints() : string {
      return toPoints([
        getPoint(this.triangleAngle, 47),
        getPoint(this.triangleAngle - 8, 63),
        getPoint(this.triangleAngle + 8, 63)
      ])
    },
    arrowPath() : string {
      const start = getPoint(this.triangleAngle + this.direction * ARROW_START, ARROW_RADIUS)
      const end = getPoint(this.triangleAngle + this.direction * ARROW_END, ARROW_RADIUS)
      const sweep = this.direction > 0 ? 1 : 0
      return `M ${start.x} ${start.y} A ${ARROW_RADIUS} ${ARROW_RADIUS} 0 0 ${sweep} ${end.x} ${end.y}`
    },
    arrowHeadPoints() : string {
      const angle = this.triangleAngle + this.direction * ARROW_END
      return toPoints([
        getPoint(angle + this.direction * 26, ARROW_RADIUS),
        getPoint(angle - this.direction * 3, ARROW_RADIUS + 11),
        getPoint(angle - this.direction * 3, ARROW_RADIUS - 11)
      ])
    }
  }
})

interface Point {
  x: number
  y: number
}
interface Hex {
  key: string
  points: string
  highlight: boolean
}

function getPoint(angle : number, radius : number) : Point {
  const radians = angle * Math.PI / 180
  return { x: round(radius * Math.sin(radians)), y: round(-radius * Math.cos(radians)) }
}

function getHexPoints(x : number, y : number, size : number) : string {
  return toPoints([30, 90, 150, 210, 270, 330].map(angle => {
    const corner = getPoint(angle, size)
    return { x: round(x + corner.x), y: round(y + corner.y) }
  }))
}

function toPoints(points : Point[]) : string {
  return points.map(point => `${point.x},${point.y}`).join(' ')
}

function round(value : number) : number {
  return Math.round(value * 100) / 100
}
</script>

<style lang="scss" scoped>
.crater {
  width: 6rem;
  height: 6rem;
  background-color: #000;
  border-radius: 0.75rem;
}
.rim {
  fill: #20262b;
  stroke: #9aa7ad;
  stroke-width: 2;
}
.hex {
  fill: #3c464b;
  stroke: #8b989e;
  stroke-width: 1;
  &.highlight {
    fill: #a9b4b8;
  }
}
.arrow-outline {
  fill: none;
  stroke: #fff;
  stroke-width: 11;
}
.arrow-line {
  fill: none;
  stroke: #000;
  stroke-width: 7;
}
.arrow-head {
  fill: #000;
  stroke: #fff;
  stroke-width: 2;
}
.triangle {
  fill: #fff;
  stroke: #000;
  stroke-width: 2;
  stroke-linejoin: round;
}
</style>
