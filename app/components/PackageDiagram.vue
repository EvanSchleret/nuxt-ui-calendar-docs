<script setup lang="ts">
const days = ['Mon 15', 'Tue 16', 'Wed 17', 'Thu 18']
const events = [
    { title: 'Planning', x: 98, y: 116, color: 'primary' },
    { title: 'Research', x: 199, y: 222, color: 'success' },
    { title: 'Design review', x: 300, y: 169, color: 'primary' },
    { title: 'Demo', x: 401, y: 275, color: 'warning' }
]
</script>

<template>
    <svg
        viewBox="0 0 540 390"
        class="form-diagram"
        aria-hidden="true"
        font-size="13"
        fill="var(--ui-text)"
    >
        <rect
            x="26"
            y="22"
            width="492"
            height="340"
            rx="20"
            fill="var(--ui-bg)"
            stroke="var(--ui-border-accented)"
        />
        <text
            x="50"
            y="61"
            font-size="21"
            font-weight="700"
        >June 2026</text>
        <text
            x="486"
            y="60"
            text-anchor="end"
            fill="var(--ui-primary)"
        >Week</text>
        <g
            v-for="(day, index) in days"
            :key="day"
        >
            <path
                :d="`M${94 + index * 101} 108v238`"
                stroke="var(--ui-border)"
            />
            <text
                :x="144 + index * 101"
                y="94"
                text-anchor="middle"
            >{{ day }}</text>
        </g>
        <g
            v-for="hour in 5"
            :key="hour"
            :transform="`translate(0 ${55 + hour * 53})`"
        >
            <text
                x="80"
                y="5"
                text-anchor="end"
                fill="var(--ui-text-muted)"
            >{{ hour + 8 }}:00</text>
            <path
                d="M90 0h408"
                stroke="var(--ui-border)"
            />
        </g>
        <g
            v-for="event in events"
            :key="event.title"
            :transform="`translate(${event.x} ${event.y})`"
            :fill="`var(--ui-${event.color})`"
        >
            <rect
                width="93"
                height="40"
                rx="6"
                opacity=".14"
            />
            <rect
                width="3"
                height="40"
                rx="1.5"
            />
            <text
                x="8"
                y="24"
                font-size="12"
                font-weight="600"
                fill="var(--ui-text-highlighted)"
            >{{ event.title }}</text>
        </g>
        <path
            d="M94 250h404"
            stroke="var(--ui-error)"
        />
        <circle
            cx="94"
            cy="250"
            r="4"
            fill="var(--ui-error)"
        />
    </svg>
</template>
