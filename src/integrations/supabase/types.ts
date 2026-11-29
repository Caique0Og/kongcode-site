export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  public: {
    Tables: {
      admin_emails: {
        Row: { created_at: string; email: string };
        Insert: { created_at?: string; email: string };
        Update: { created_at?: string; email?: string };
        Relationships: [];
      };
      admin_audit_log: {
        Row: {
          action: string;
          actor_email: string | null;
          actor_id: string | null;
          created_at: string;
          id: number;
          new_data: Json | null;
          old_data: Json | null;
          record_id: string | null;
          table_name: string;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      clubs: {
        Row: {
          created_at: string;
          description: string;
          id: string;
          image_url: string;
          name: string;
          sort_order: number;
          whatsapp_url: string;
        };
        Insert: {
          created_at?: string;
          description: string;
          id?: string;
          image_url: string;
          name: string;
          sort_order?: number;
          whatsapp_url: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          id?: string;
          image_url?: string;
          name?: string;
          sort_order?: number;
          whatsapp_url?: string;
        };
        Relationships: [];
      };
      events: {
        Row: {
          cover_url: string;
          created_at: string;
          description: string;
          event_date: string;
          event_time: string;
          id: string;
          location: string;
          ticket_url: string | null;
          title: string;
        };
        Insert: {
          cover_url: string;
          created_at?: string;
          description: string;
          event_date: string;
          event_time: string;
          id?: string;
          location: string;
          ticket_url?: string | null;
          title: string;
        };
        Update: {
          cover_url?: string;
          created_at?: string;
          description?: string;
          event_date?: string;
          event_time?: string;
          id?: string;
          location?: string;
          ticket_url?: string | null;
          title?: string;
        };
        Relationships: [];
      };
      product_orders: {
        Row: {
          color: string | null;
          amount: number | null;
          created_at: string;
          delivered_at: string | null;
          delivery_status: string;
          email: string;
          full_name: string;
          id: string;
          mp_payment_id: string | null;
          mp_preference_id: string | null;
          order_code: string;
          paid_at: string | null;
          payment_status: string;
          phone: string;
          product_id: string | null;
          product_name: string;
          ra: string | null;
          sheet_synced: boolean;
          size: string;
          user_id: string | null;
        };
        Insert: {
          color?: string | null;
          amount?: number | null;
          created_at?: string;
          delivered_at?: string | null;
          delivery_status?: string;
          email: string;
          full_name: string;
          id?: string;
          mp_payment_id?: string | null;
          mp_preference_id?: string | null;
          order_code?: string;
          paid_at?: string | null;
          payment_status?: string;
          phone: string;
          product_id?: string | null;
          product_name: string;
          ra?: string | null;
          sheet_synced?: boolean;
          size: string;
          user_id?: string | null;
        };
        Update: {
          color?: string | null;
          amount?: number | null;
          created_at?: string;
          delivered_at?: string | null;
          delivery_status?: string;
          email?: string;
          full_name?: string;
          id?: string;
          mp_payment_id?: string | null;
          mp_preference_id?: string | null;
          order_code?: string;
          paid_at?: string | null;
          payment_status?: string;
          phone?: string;
          product_id?: string | null;
          product_name?: string;
          ra?: string | null;
          sheet_synced?: boolean;
          size?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      products: {
        Row: {
          category: string;
          colors: string[];
          created_at: string;
          description: string;
          id: string;
          images: string[];
          name: string;
          order_url: string | null;
          price: number | null;
          sizes: string[];
        };
        Insert: {
          category?: string;
          colors?: string[];
          created_at?: string;
          description: string;
          id?: string;
          images?: string[];
          name: string;
          order_url?: string | null;
          price?: number | null;
          sizes?: string[];
        };
        Update: {
          category?: string;
          colors?: string[];
          created_at?: string;
          description?: string;
          id?: string;
          images?: string[];
          name?: string;
          order_url?: string | null;
          price?: number | null;
          sizes?: string[];
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Insert: {
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_site_owner: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const;
