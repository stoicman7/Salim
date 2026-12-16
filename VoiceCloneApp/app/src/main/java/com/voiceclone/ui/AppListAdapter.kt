package com.voiceclone.ui

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.voiceclone.databinding.ItemAppBinding
import com.voiceclone.virtual.VirtualAppInfo

class AppListAdapter(
    private val onCloneClick: (VirtualAppInfo) -> Unit,
    private val onLaunchClick: (VirtualAppInfo) -> Unit
) : RecyclerView.Adapter<AppListAdapter.AppVH>() {

    private val items = mutableListOf<VirtualAppInfo>()

    fun submitList(list: List<VirtualAppInfo>) {
        items.clear()
        items.addAll(list)
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): AppVH {
        val binding = ItemAppBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return AppVH(binding)
    }

    override fun onBindViewHolder(holder: AppVH, position: Int) = holder.bind(items[position])

    override fun getItemCount(): Int = items.size

    inner class AppVH(private val b: ItemAppBinding) : RecyclerView.ViewHolder(b.root) {
        fun bind(app: VirtualAppInfo) {
            b.tvAppName.text = app.appName
            b.tvPackageName.text = app.packageName
            b.ivAppIcon.setImageDrawable(app.icon)

            if (app.isCloned) {
                b.btnAction.text = "Launch"
                b.btnAction.setOnClickListener { onLaunchClick(app) }
            } else {
                b.btnAction.text = "Clone"
                b.btnAction.setOnClickListener { onCloneClick(app) }
            }
        }
    }
}
