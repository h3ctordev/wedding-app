import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useGuestsStore } from "../stores/guests";
import LandingPage from "../views/LandingPage.vue";
import DigitalInvitation from "../views/DigitalInvitation.vue";
import RsvpForm from "../views/RsvpForm.vue";
import AdminLogin from "../views/admin/AdminLogin.vue";
import AdminDashboard from "../views/admin/AdminDashboard.vue";
import GuestList from "../views/admin/GuestList.vue";
import AddGuest from "../views/admin/AddGuest.vue";
import NotFound from "../views/NotFound.vue";
import type { RouteRecordRaw } from "vue-router";
import { useWeddingStore } from "@/stores/wedding";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: LandingPage,
  },
  {
    path: "/invitacion/:code",
    name: "invitation",
    component: DigitalInvitation,
    props: true,
    beforeEnter: async (to, from, next) => {
      try {
        const guestsStore = useGuestsStore();
        const weddingStore = useWeddingStore();
        const code = Array.isArray(to.params.code)
          ? to.params.code[0]
          : to.params.code;
        await guestsStore.findGuestByCode(code);
        await weddingStore.fetchWeddingData();
        next();
      } catch (error) {
        console.error(error);
        next({ name: "admin" });
      }
    },
  },
  {
    path: "/confirmar/:code",
    name: "rsvp",
    component: RsvpForm,
    props: true,
  },
  {
    path: "/admin",
    name: "admin",
    component: AdminLogin,
  },
  {
    path: "/login",
    name: "login",
    redirect: { name: "admin" },
  },
  {
    path: "/admin/dashboard",
    name: "admin-dashboard",
    component: AdminDashboard,
    meta: { requiresAuth: true },
    beforeEnter: async (to, from, next) => {
      const guestsStore = useGuestsStore();
      await guestsStore.fetchGuests();
      next();
    },
  },
  {
    path: "/admin/guests",
    name: "guest-list",
    component: GuestList,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/guests/add",
    name: "add-guest",
    component: AddGuest,
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/guests/:code/edit",
    name: "edit-guest",
    component: () => import("../views/admin/EditGuest.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/wedding",
    name: "wedding-data",
    component: () => import("../views/admin/WeddingData.vue"),
    meta: { requiresAuth: true },
  },
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFound },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  try {
    const authStore = useAuthStore();
    const isAuthenticated =
      authStore.isAuthenticated || localStorage.getItem("authToken");

    if (
      to.matched.some((record) => record.meta.requiresAuth) &&
      !isAuthenticated
    ) {
      next({ name: "admin" });
    } else if (to.path === "/admin" && isAuthenticated) {
      next({ name: "admin-dashboard" });
    } else {
      next();
    }
  } catch (error) {
    console.error("Error in router beforeEach", error);
    console.error(error);
  }
});

export default router;
