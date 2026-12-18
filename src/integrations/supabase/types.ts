export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      coin_ledger: {
        Row: {
          coins: number
          created_at: string
          id: string
          kind: string
          note: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          id?: string
          kind: string
          note?: string | null
          title: string
          user_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          id?: string
          kind?: string
          note?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_bonus_claims: {
        Row: {
          bonus_date: string
          coins: number
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bonus_date: string
          coins?: number
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          bonus_date?: string
          coins?: number
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      deposits: {
        Row: {
          amount_inr: number
          coins: number
          created_at: string
          id: string
          proof_url: string | null
          reviewed_at: string | null
          status: Database["public"]["Enums"]["req_status"]
          user_id: string
          utr: string
        }
        ComputedFields: never
        Insert: {
          amount_inr: number
          coins: number
          created_at?: string
          id?: string
          proof_url?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["req_status"]
          user_id: string
          utr?: string
        }
        Update: {
          amount_inr?: number
          coins?: number
          created_at?: string
          id?: string
          proof_url?: string | null
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["req_status"]
          user_id?: string
          utr?: string
        }
        Relationships: []
      }
      device_accounts: {
        Row: {
          created_at: string
          device_id: string
          fingerprint: string
          id: string
          user_agent: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          fingerprint?: string
          id?: string
          user_agent?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_id?: string
          fingerprint?: string
          id?: string
          user_agent?: string
          user_id?: string
        }
        Relationships: []
      }
      leaderboard_payouts: {
        Row: {
          coins: number
          created_at: string
          earned_coins: number
          id: string
          rank: number
          user_id: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          earned_coins?: number
          id?: string
          rank: number
          user_id: string
          week_start: string
        }
        Update: {
          coins?: number
          created_at?: string
          earned_coins?: number
          id?: string
          rank?: number
          user_id?: string
          week_start?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          coins: number
          created_at: string
          dob: string | null
          email: string
          id: string
          mobile: string
          name: string
          referral_code: string
          referred_by: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          coins?: number
          created_at?: string
          dob?: string | null
          email?: string
          id: string
          mobile?: string
          name?: string
          referral_code: string
          referred_by?: string | null
        }
        Update: {
          avatar_url?: string | null
          coins?: number
          created_at?: string
          dob?: string | null
          email?: string
          id?: string
          mobile?: string
          name?: string
          referral_code?: string
          referred_by?: string | null
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          active: boolean
          code: string
          coins: number
          created_at: string
          expires_at: string | null
          id: string
          max_uses: number
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code: string
          coins: number
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number
          updated_at?: string
          used_count?: number
        }
        Update: {
          active?: boolean
          code?: string
          coins?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          max_uses?: number
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          coins: number
          created_at: string
          id: string
          promo_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          id?: string
          promo_id: string
          user_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          id?: string
          promo_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_earnings: {
        Row: {
          coins: number
          created_at: string
          id: string
          referred_id: string
          referrer_id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          id?: string
          referred_id: string
          referrer_id: string
          source?: string
        }
        Update: {
          coins?: number
          created_at?: string
          id?: string
          referred_id?: string
          referrer_id?: string
          source?: string
        }
        Relationships: []
      }
      referral_event_rewards: {
        Row: {
          coins: number
          created_at: string
          event_key: string
          referred_id: string
          referrer_id: string
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          coins?: number
          created_at?: string
          event_key: string
          referred_id: string
          referrer_id: string
          submission_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          event_key?: string
          referred_id?: string
          referrer_id?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_event_rewards_event_key_fkey"
            columns: ["event_key"]
            isOneToOne: false
            referencedRelation: "referral_events"
            referencedColumns: ["key"]
          },
        ]
      }
      referral_events: {
        Row: {
          delivery_id: string
          ends_at: string
          key: string
          published_at: string
        }
        ComputedFields: never
        Insert: {
          delivery_id: string
          ends_at: string
          key: string
          published_at: string
        }
        Update: {
          delivery_id?: string
          ends_at?: string
          key?: string
          published_at?: string
        }
        Relationships: []
      }
      spin_results: {
        Row: {
          coins: number
          collected: boolean
          created_at: string
          id: string
          label: string
          spin_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins?: number
          collected?: boolean
          created_at?: string
          id?: string
          label: string
          spin_date: string
          user_id: string
        }
        Update: {
          coins?: number
          collected?: boolean
          created_at?: string
          id?: string
          label?: string
          spin_date?: string
          user_id?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          admin_note: string | null
          claimed_at: string
          expires_at: string | null
          id: string
          note: string | null
          proof_url: string | null
          reviewed_at: string | null
          reward_coins: number
          status: Database["public"]["Enums"]["req_status"]
          submitted_at: string | null
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          claimed_at?: string
          expires_at?: string | null
          id?: string
          note?: string | null
          proof_url?: string | null
          reviewed_at?: string | null
          reward_coins?: number
          status?: Database["public"]["Enums"]["req_status"]
          submitted_at?: string | null
          task_id: string
          user_id: string
        }
        Update: {
          admin_note?: string | null
          claimed_at?: string
          expires_at?: string | null
          id?: string
          note?: string | null
          proof_url?: string | null
          reviewed_at?: string | null
          reward_coins?: number
          status?: Database["public"]["Enums"]["req_status"]
          submitted_at?: string | null
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          active: boolean
          allow_multiple: boolean
          approved: boolean
          category: string
          claimed_count: number
          created_at: string
          created_by: string | null
          description: string
          disabled: boolean
          id: string
          is_admin_task: boolean
          link: string | null
          reward_coins: number
          sample_image_url: string | null
          title: string
          total_slots: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          allow_multiple?: boolean
          approved?: boolean
          category?: string
          claimed_count?: number
          created_at?: string
          created_by?: string | null
          description?: string
          disabled?: boolean
          id?: string
          is_admin_task?: boolean
          link?: string | null
          reward_coins: number
          sample_image_url?: string | null
          title: string
          total_slots?: number
        }
        Update: {
          active?: boolean
          allow_multiple?: boolean
          approved?: boolean
          category?: string
          claimed_count?: number
          created_at?: string
          created_by?: string | null
          description?: string
          disabled?: boolean
          id?: string
          is_admin_task?: boolean
          link?: string | null
          reward_coins?: number
          sample_image_url?: string | null
          title?: string
          total_slots?: number
        }
        Relationships: []
      }
      telegram_identities: {
        Row: {
          device_id: string
          linked_at: string
          phone: string
          telegram_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          device_id: string
          linked_at?: string
          phone: string
          telegram_id: number
          user_id: string
        }
        Update: {
          device_id?: string
          linked_at?: string
          phone?: string
          telegram_id?: number
          user_id?: string
        }
        Relationships: []
      }
      telegram_link_sessions: {
        Row: {
          consumed_at: string | null
          created_at: string
          device_id: string
          device_verified_at: string | null
          expires_at: string
          owner_id: string | null
          phone: string | null
          telegram_id: number | null
          token_hash: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          device_id: string
          device_verified_at?: string | null
          expires_at?: string
          owner_id?: string | null
          phone?: string | null
          telegram_id?: number | null
          token_hash: string
          verified_at?: string | null
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          device_id?: string
          device_verified_at?: string | null
          expires_at?: string
          owner_id?: string | null
          phone?: string | null
          telegram_id?: number | null
          token_hash?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      withdrawals: {
        Row: {
          admin_note: string | null
          amount_inr: number
          coins: number
          created_at: string
          id: string
          method: string
          payout_detail: string
          reviewed_at: string | null
          status: Database["public"]["Enums"]["req_status"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount_inr: number
          coins: number
          created_at?: string
          id?: string
          method: string
          payout_detail?: string
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["req_status"]
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount_inr?: number
          coins?: number
          created_at?: string
          id?: string
          method?: string
          payout_detail?: string
          reviewed_at?: string | null
          status?: Database["public"]["Enums"]["req_status"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_task_slot: {
        Args: { p_minutes: number; p_task_id: string; p_user_id: string }
        Returns: string
      }
      consume_telegram_link: {
        Args: { p_signup?: boolean; p_token: string; p_user_id: string }
        Returns: undefined
      }
      gen_referral_code: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      pay_newbie_referral_event: {
        Args: { p_submission_id: string }
        Returns: boolean
      }
      recount_task_slots: { Args: { p_task_id: string }; Returns: undefined }
      redeem_promo_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: number
      }
      register_device_account: {
        Args: {
          p_device_id: string
          p_fingerprint: string
          p_user_agent: string
          p_user_id: string
        }
        Returns: string
      }
      start_newbie_referral_event: {
        Args: { p_delivery_id: string; p_published_at: string }
        Returns: undefined
      }
      weekly_task_earnings: {
        Args: { p_end: string; p_start: string }
        Returns: {
          coins: number
          tasks: number
          user_id: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "user"
      req_status: "pending" | "approved" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      req_status: ["pending", "approved", "rejected"],
    },
  },
} as const
